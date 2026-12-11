#!/usr/bin/env python3
"""MINI MARKET backend: заказы -> Telegram + база, панель администратора, цены и наличие.
Только стандартная библиотека Python 3 (ничего устанавливать не нужно)."""
import hashlib, hmac, html, json, os, re, secrets, sqlite3, threading, time, urllib.parse, urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

BASE = os.path.dirname(os.path.abspath(__file__))


def load_env():
    env = {}
    try:
        for line in open(os.path.join(BASE, ".env"), encoding="utf-8"):
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip()
    except FileNotFoundError:
        pass
    return env


ENV = load_env()
TG_TOKEN = ENV.get("TG_TOKEN", "")
TG_CHAT = ENV.get("TG_CHAT", "")
TG_API = ENV.get("TG_API", "https://api.telegram.org")
ADMIN_PASS = ENV.get("ADMIN_PASS", "")
SECRET = (ENV.get("SECRET") or secrets.token_hex(16)).encode()
SITE = ENV.get("SITE", "https://onlineminimarket.duckdns.org").rstrip("/")
ORIGINS = [o.strip().rstrip("/") for o in ENV.get("ORIGINS", SITE).split(",") if o.strip()]
PORT = int(ENV.get("PORT", "8080"))
DB_PATH = os.path.join(BASE, "data.db")
STATUSES = {"new": "🆕 Новый", "accepted": "✅ Принят", "onway": "🚚 В пути", "done": "✔️ Доставлен", "cancel": "❌ Отменён"}

db_lock = threading.Lock()
db = sqlite3.connect(DB_PATH, check_same_thread=False)
db.execute("""CREATE TABLE IF NOT EXISTS orders(
  id INTEGER PRIMARY KEY AUTOINCREMENT, created INTEGER, name TEXT, phone TEXT, zone TEXT, address TEXT,
  items TEXT, subtotal REAL, delivery REAL, total REAL, extra TEXT, status TEXT DEFAULT 'new',
  tg_message INTEGER, flags TEXT DEFAULT '')""")
db.execute("CREATE TABLE IF NOT EXISTS overrides(name TEXT PRIMARY KEY, price REAL, hidden INTEGER DEFAULT 0, soldout INTEGER DEFAULT 0)")
db.commit()


def q(sql, args=(), one=False, commit=False):
    with db_lock:
        cur = db.execute(sql, args)
        if commit:
            db.commit()
        rows = cur.fetchall()
        cols = [c[0] for c in cur.description] if cur.description else []
    out = [dict(zip(cols, r)) for r in rows]
    return (out[0] if out else None) if one else out


# ---------------- каталог сайта (для проверки цен и панели) ----------------
_catalog = {"t": 0, "items": []}


def catalog():
    if time.time() - _catalog["t"] > 600:
        try:
            with urllib.request.urlopen(SITE + "/products.json?t=%d" % time.time(), timeout=10) as r:
                data = json.load(r)
            _catalog.update(t=time.time(), items=[{"name": p["name"], "price": float(p["price"])} for p in data])
        except Exception as e:
            print("catalog:", e)
            _catalog["t"] = time.time() - 540  # повтор через минуту
    return _catalog["items"]


def overrides():
    return {r["name"]: {"price": r["price"], "hidden": bool(r["hidden"]), "soldout": bool(r["soldout"])}
            for r in q("SELECT * FROM overrides")}


# ---------------- Telegram ----------------
def tg(method, data):
    if not TG_TOKEN:
        return None
    try:
        req = urllib.request.Request("%s/bot%s/%s" % (TG_API, TG_TOKEN, method), json.dumps(data).encode(),
                                     {"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=35) as r:
            return json.load(r)
    except Exception as e:
        print("telegram", method, "error:", e)
        return None


def keyboard(oid):
    return {"inline_keyboard": [
        [{"text": "✅ Принять", "callback_data": "s:%d:accepted" % oid}, {"text": "🚚 В пути", "callback_data": "s:%d:onway" % oid}],
        [{"text": "✔️ Доставлен", "callback_data": "s:%d:done" % oid}, {"text": "❌ Отмена", "callback_data": "s:%d:cancel" % oid}]]}


def order_text(o):
    items = json.loads(o["items"])
    lines = "\n".join("• %s — %sшт (%.2f ₾)" % (html.escape(i["name"]), i["qty"], i["price"] * i["qty"]) for i in items)
    flags = ("\n⚠️ " + html.escape(o["flags"])) if o["flags"] else ""
    return ("🛒 <b>Заказ №%d</b>  %s\n\n👤 %s\n📞 +995%s\n🌐 %s\n📍 %s\n\n%s\n\n💰 Товары: %.2f ₾\n🚚 Доставка: %.2f ₾\n✅ <b>Итого: %.2f ₾</b>\n\n%s%s"
            % (o["id"], STATUSES.get(o["status"], o["status"]), html.escape(o["name"]), html.escape(o["phone"]),
               html.escape(o["zone"]), html.escape(o["address"]), lines, o["subtotal"], o["delivery"], o["total"],
               html.escape(o["extra"]), flags))


def push_order(oid):
    o = q("SELECT * FROM orders WHERE id=?", (oid,), one=True)
    res = tg("sendMessage", {"chat_id": TG_CHAT, "text": order_text(o), "parse_mode": "HTML", "reply_markup": keyboard(oid)})
    if res and res.get("ok"):
        q("UPDATE orders SET tg_message=? WHERE id=?", (res["result"]["message_id"], oid), commit=True)


def set_status(oid, status, edit=True):
    if status not in STATUSES:
        return False
    q("UPDATE orders SET status=? WHERE id=?", (status, oid), commit=True)
    o = q("SELECT * FROM orders WHERE id=?", (oid,), one=True)
    if o and edit and o["tg_message"]:
        tg("editMessageText", {"chat_id": TG_CHAT, "message_id": o["tg_message"], "text": order_text(o),
                               "parse_mode": "HTML", "reply_markup": keyboard(oid)})
    return bool(o)


def poll_telegram():
    offset = 0
    while True:
        res = tg("getUpdates", {"offset": offset, "timeout": 25, "allowed_updates": ["callback_query", "message"]})
        if not res or not res.get("ok"):
            time.sleep(5)
            continue
        for u in res["result"]:
            offset = u["update_id"] + 1
            cb = u.get("callback_query")
            if cb and str(cb["message"]["chat"]["id"]) == TG_CHAT:
                m = re.match(r"s:(\d+):(\w+)$", cb.get("data", ""))
                if m and set_status(int(m.group(1)), m.group(2)):
                    tg("answerCallbackQuery", {"callback_query_id": cb["id"], "text": STATUSES[m.group(2)]})
                else:
                    tg("answerCallbackQuery", {"callback_query_id": cb["id"], "text": "Ошибка"})
            msg = u.get("message")
            if msg and msg.get("text") and not TG_CHAT:
                # помощь при настройке: бот сам скажет номер чата
                tg("sendMessage", {"chat_id": msg["chat"]["id"], "text": "Ваш chat id: %s" % msg["chat"]["id"]})
            elif msg and msg.get("text", "").startswith("/orders") and str(msg["chat"]["id"]) == TG_CHAT:
                rows = q("SELECT id,status,name,total FROM orders ORDER BY id DESC LIMIT 10")
                tg("sendMessage", {"chat_id": TG_CHAT, "text": "\n".join(
                    "№%d %s — %s — %.2f ₾" % (r["id"], STATUSES.get(r["status"], ""), r["name"], r["total"]) for r in rows) or "Заказов пока нет"})


# ---------------- защита ----------------
hits = {}


def limited(ip, key, limit, window):
    now = time.time()
    lst = [t for t in hits.get((ip, key), []) if now - t < window]
    if len(lst) >= limit:
        hits[(ip, key)] = lst
        return True
    lst.append(now)
    hits[(ip, key)] = lst
    return False


def make_token():
    exp = str(int(time.time()) + 12 * 3600)
    return exp + "." + hmac.new(SECRET, exp.encode(), hashlib.sha256).hexdigest()


def check_token(tok):
    try:
        exp, sig = tok.split(".")
        return int(exp) > time.time() and hmac.compare_digest(sig, hmac.new(SECRET, exp.encode(), hashlib.sha256).hexdigest())
    except Exception:
        return False


def clean(v, n=300):
    return re.sub(r"[\x00-\x08\x0b-\x1f]", "", str(v or ""))[:n].strip()


# ---------------- HTTP ----------------
class H(BaseHTTPRequestHandler):
    server_version = "MM"

    def log_message(self, fmt, *a):
        pass

    def ip(self):
        return self.headers.get("X-Forwarded-For", self.client_address[0]).split(",")[0].strip()

    def cors(self):
        o = self.headers.get("Origin", "")
        if o.rstrip("/") in ORIGINS:
            self.send_header("Access-Control-Allow-Origin", o)
            self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")

    def send(self, code, body, ctype="application/json; charset=utf-8"):
        raw = body if isinstance(body, bytes) else (json.dumps(body, ensure_ascii=False) if not isinstance(body, str) else body).encode()
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.cors()
        self.end_headers()
        self.wfile.write(raw)

    def body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if n > 40000:
            raise ValueError("big")
        return json.loads(self.rfile.read(n) or b"{}")

    def admin(self):
        return check_token(self.headers.get("Authorization", "").replace("Bearer ", ""))

    def do_OPTIONS(self):
        self.send(204, b"")

    def do_GET(self):
        p = urllib.parse.urlparse(self.path).path
        if p == "/api/health":
            return self.send(200, {"ok": True})
        if p == "/api/overrides":
            return self.send(200, {"items": overrides()})
        if p in ("/", "/admin"):
            return self.send(200, ADMIN_HTML, "text/html; charset=utf-8")
        if p == "/api/admin/orders":
            if not self.admin():
                return self.send(401, {"error": "auth"})
            rows = q("SELECT id,created,name,phone,zone,address,items,subtotal,delivery,total,extra,status,flags FROM orders ORDER BY id DESC LIMIT 100")
            for r in rows:
                r["items"] = json.loads(r["items"])
            return self.send(200, {"orders": rows, "statuses": STATUSES})
        if p == "/api/admin/products":
            if not self.admin():
                return self.send(401, {"error": "auth"})
            ov = overrides()
            items = [{"name": c["name"], "price": c["price"], "price_ov": ov.get(c["name"], {}).get("price"),
                      "hidden": ov.get(c["name"], {}).get("hidden", False), "soldout": ov.get(c["name"], {}).get("soldout", False)}
                     for c in catalog()]
            return self.send(200, {"items": items})
        self.send(404, {"error": "not found"})

    def do_POST(self):
        p = urllib.parse.urlparse(self.path).path
        ip = self.ip()
        try:
            d = self.body()
        except Exception:
            return self.send(400, {"error": "bad json"})
        if p == "/api/order":
            if limited(ip, "order", 5, 600):
                return self.send(429, {"error": "too many"})
            try:
                items = [{"name": clean(i["name"], 150), "qty": max(1, min(99, int(i["qty"]))), "price": float(i["price"])}
                         for i in d["items"][:80]]
                if not items:
                    raise ValueError
                subtotal = round(sum(i["price"] * i["qty"] for i in items), 2)
                delivery = max(0.0, min(100.0, float(d.get("delivery", 0))))
            except Exception:
                return self.send(400, {"error": "bad order"})
            flags = []
            prices = {c["name"]: c["price"] for c in catalog()}
            ov = overrides()
            for i in items:
                real = ov.get(i["name"], {}).get("price") or prices.get(i["name"])
                if real is None:
                    flags.append("товар не найден в каталоге: " + i["name"])
                elif abs(real - i["price"]) > 0.005:
                    flags.append("цена %s: в корзине %.2f, в каталоге %.2f" % (i["name"], i["price"], real))
                if ov.get(i["name"], {}).get("soldout"):
                    flags.append("нет в наличии: " + i["name"])
            extra = clean(d.get("extra"), 1500)
            q("INSERT INTO orders(created,name,phone,zone,address,items,subtotal,delivery,total,extra,flags) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
              (int(time.time()), clean(d.get("name"), 120), clean(d.get("phone"), 20), clean(d.get("zone"), 120),
               clean(d.get("address"), 300), json.dumps(items, ensure_ascii=False), subtotal, delivery,
               round(subtotal + delivery, 2), extra, "; ".join(flags)[:600]), commit=True)
            oid = q("SELECT last_insert_rowid() AS i", one=True)["i"]
            threading.Thread(target=push_order, args=(oid,), daemon=True).start()
            return self.send(200, {"ok": True, "id": oid})
        if p == "/api/admin/login":
            if limited(ip, "login", 6, 600):
                return self.send(429, {"error": "too many"})
            if ADMIN_PASS and hmac.compare_digest(str(d.get("password", "")), ADMIN_PASS):
                return self.send(200, {"token": make_token()})
            return self.send(401, {"error": "wrong"})
        if not self.admin():
            return self.send(401, {"error": "auth"})
        if p == "/api/admin/status":
            return self.send(200, {"ok": set_status(int(d["id"]), str(d["status"]))})
        if p == "/api/admin/override":
            name = clean(d.get("name"), 150)
            price = d.get("price")
            price = float(price) if price not in (None, "") else None
            q("INSERT INTO overrides(name,price,hidden,soldout) VALUES(?,?,?,?) ON CONFLICT(name) DO UPDATE SET price=excluded.price,hidden=excluded.hidden,soldout=excluded.soldout",
              (name, price, 1 if d.get("hidden") else 0, 1 if d.get("soldout") else 0), commit=True)
            return self.send(200, {"ok": True})
        self.send(404, {"error": "not found"})


ADMIN_HTML = open(os.path.join(BASE, "admin.html"), encoding="utf-8").read() if os.path.exists(os.path.join(BASE, "admin.html")) else "admin.html missing"

if __name__ == "__main__":
    if not ADMIN_PASS or ADMIN_PASS == "CHANGE_ME":
        print("ВНИМАНИЕ: ADMIN_PASS не задан в .env — вход в панель закрыт")
    if TG_TOKEN:
        threading.Thread(target=poll_telegram, daemon=True).start()
    print("MINI MARKET API on port", PORT)
    ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever()
