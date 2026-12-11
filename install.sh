#!/bin/bash
# Установка бэкенда Mini Market. Запуск: bash install.sh ИМЯ.duckdns.org
set -e
DOMAIN="$1"
[ -z "$DOMAIN" ] && { echo "Укажи домен: bash install.sh имя.duckdns.org"; exit 1; }
D=/opt/minimarket
sudo mkdir -p $D && sudo chown opc:opc $D
cp server.py admin.html $D/
cd $D
if [ ! -f .env ]; then
  read -r -p "Telegram токен бота (вставь, он не виден мне): " TGT
  read -r -s -p "Пароль админки (придумай, не показывается): " ADM; echo
  SEC=$(head -c 32 /dev/urandom | base64 | tr -d '/+=\n')
  cat > .env <<E2
TG_TOKEN=$TGT
TG_CHAT=
ADMIN_PASS=$ADM
SECRET=$SEC
SITE=https://onlineminimarket.duckdns.org
ORIGINS=https://onlineminimarket.duckdns.org
PORT=8080
E2
  chmod 600 .env
fi
sudo tee /etc/systemd/system/minimarket.service >/dev/null <<E3
[Unit]
Description=Mini Market backend
After=network.target
[Service]
User=opc
WorkingDirectory=$D
ExecStart=/usr/bin/python3 $D/server.py
Restart=always
[Install]
WantedBy=multi-user.target
E3
if [ ! -x /usr/local/bin/caddy ]; then
  curl -fsSL "https://caddyserver.com/api/download?os=linux&arch=amd64" -o /tmp/caddy
  sudo install -m 755 /tmp/caddy /usr/local/bin/caddy
  sudo setcap cap_net_bind_service=+ep /usr/local/bin/caddy || true
fi
sudo mkdir -p /etc/caddy
echo "$DOMAIN {
  reverse_proxy 127.0.0.1:8080
}" | sudo tee /etc/caddy/Caddyfile >/dev/null
sudo tee /etc/systemd/system/caddy-mm.service >/dev/null <<E4
[Unit]
Description=Caddy for Mini Market
After=network.target
[Service]
User=opc
Environment=XDG_DATA_HOME=/opt/minimarket/caddy
ExecStart=/usr/local/bin/caddy run --config /etc/caddy/Caddyfile
Restart=always
[Install]
WantedBy=multi-user.target
E4
sudo firewall-cmd --permanent --add-port=80/tcp --add-port=443/tcp >/dev/null
sudo firewall-cmd --reload >/dev/null
sudo systemctl daemon-reload
sudo systemctl enable --now minimarket caddy-mm
sleep 3
systemctl is-active minimarket caddy-mm
curl -s http://127.0.0.1:8080/api/health; echo
echo "Готово. Напиши боту в Telegram /start — он ответит chat id. Потом: nano $D/.env (TG_CHAT=...) и sudo systemctl restart minimarket"
