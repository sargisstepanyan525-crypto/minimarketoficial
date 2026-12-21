(function initThemeEarly() {
    const saved = localStorage.getItem('mm_theme');
    const theme = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
})();

let allProducts = [];
let cart = [];

// ===== Режим «только самовывоз» (доставки нет). Поставьте false, чтобы вернуть доставку. =====
const MM_PICKUP_ONLY = true;
const PICKUP_TEXTS = {
 "ka": {
  "hero_subtitle": "აირჩიეთ პროდუქტი, დაელაპარაკეთ ჩვენს AI კონსულტანტს — და თქვენი შეკვეთა მზად დაგხვდებათ მაღაზიაში.",
  "feature_delivery_label": "თვითგატანა",
  "feature_delivery_value": "უფასოდ",
  "ticket_zone_label": "გატანის ადგილი",
  "ticket_zone_value": "მაღაზია, იაძის ქ. #2ი",
  "ticket_fee_label": "ღირებულება",
  "ticket_fee_value": "უფასო",
  "bill_delivery": "თვითგატანა:",
  "zone_pickup": "თვითგატანა მაღაზიიდან",
  "ask_delivery_time": "როდის გსურთ შეკვეთის გატანა? (მიუთითეთ სასურველი დრო):",
  "ask_delivery_time_next_day": "ღამის საათებია, ამიტომ შეკვეთა მზად იქნება ხვალ. რომელ დროს გირჩევნიათ გატანა?",
  "ask_payment": "გადახდას როგორ გეგმავთ: ნაღდი ანგარიშსწორებით მაღაზიაში თუ საბანკო გადარიცხვით?",
  "ask_change": "თუ ნაღდი ანგარიშსწორებაა, ხურდა მოგიმზადოთ? (რა თანხიდან)",
  "outside_hours_notice": "🌙 ამჟამად არასამუშაო საათია (10:00 - 17:00), მაგრამ შეკვეთის გაფორმება მაინც შეგიძლიათ! შეკვეთა მზად იქნება ხვალ, თქვენს მიერ არჩეულ დროს.",
  "faq_greeting": "გამარჯობა! 👋 მე ვარ Nare AI. შემიძლია გიპასუხოთ მუშაობის საათებზე, თვითგატანაზე, გადახდაზე და სხვა კითხვებზე. რით დაგეხმაროთ?",
  "faq_ans_delivery": "ამჟამად მიწოდება არ გვაქვს — შეკვეთას აფორმებთ საიტზე და თავად იღებთ მაღაზიიდან: ახალციხე, იაძის ქ. #2ი, ყოველდღე 10:00-17:00. თვითგატანა უფასოა.",
  "faq_ans_free_delivery": "თვითგატანა სრულიად უფასოა — შეკვეთას უბრალოდ მაღაზიაში იღებთ.",
  "faq_ans_villages": "სოფლებში მიწოდება ამჟამად არ არის. შეკვეთა გააფორმეთ საიტზე და წაიღეთ მაღაზიიდან იაძის ქ. #2ი-ში.",
  "faq_ans_who": "მე ვარ Nare AI — Mini Market-ის ჭკვიანი კონსულტანტი — შემიძლია გიპასუხოთ კითხვებზე მუშაობის საათების, თვითგატანის, გადახდის და პროდუქტების შესახებ, ასევე დაგეხმაროთ შეკვეთის გაფორმებაში.",
  "faq_ans_greeting": "გამარჯობა! 👋 რით შემიძლია დაგეხმაროთ — მუშაობის საათები, თვითგატანა, გადახდა თუ კონკრეტული პროდუქტი გაინტერესებთ?",
  "faq_quick_delivery": "თვითგატანა",
  "recap_intro": "მადლობა, {name}! თქვენი შეკვეთა: {count} ერთეული, {zone}. ჯამში გადასახდელია {total} ₾. დააჭირეთ ღილაკს დასადასტურებლად 👇",
  "marquee_item_1": "შეუკვეთეთ ონლაინ — წაიღეთ მაღაზიიდან",
  "success_msg": "ყველაფერი მზადაა! 🎉 შეკვეთა მივიღეთ და დაგიკავშირდებით, როგორც კი მოვამზადებთ. გატანა: ახალციხე, იაძის ქ. #2ი. გმადლობთ, რომ ჩვენთან ხართ! 🙏"
 },
 "ru": {
  "hero_subtitle": "Выберите товары, напишите нашему AI-консультанту - и заказ будет ждать вас в магазине.",
  "feature_delivery_label": "Самовывоз",
  "feature_delivery_value": "Бесплатно",
  "ticket_zone_label": "Где забрать",
  "ticket_zone_value": "Магазин, ул. Иадзе №2и",
  "ticket_fee_label": "Стоимость",
  "ticket_fee_value": "Бесплатно",
  "bill_delivery": "Самовывоз:",
  "zone_pickup": "самовывоз из магазина",
  "ask_delivery_time": "Когда вам удобно забрать заказ? (укажите предпочтительное время):",
  "ask_delivery_time_next_day": "Сейчас ночь, поэтому заказ будет готов завтра. Какое время вам подходит?",
  "ask_payment": "Как планируете оплатить: наличными в магазине или банковским переводом?",
  "ask_change": "Если оплата наличными, приготовить ли сдачу (с какой суммы)?",
  "outside_hours_notice": "🌙 Сейчас нерабочее время (10:00 - 17:00), но вы всё равно можете оформить заказ! Он будет готов завтра, в выбранное вами время.",
  "faq_greeting": "Привет! 👋 Я Nare AI. Я могу ответить на вопросы о часах работы, самовывозе, оплате и не только. Чем помочь?",
  "faq_ans_delivery": "Сейчас доставки нет: оформите заказ на сайте и заберите его в магазине — Ахалцихе, ул. Иадзе №2и, ежедневно 10:00–17:00. Самовывоз бесплатный.",
  "faq_ans_free_delivery": "Самовывоз полностью бесплатный — вы просто забираете заказ в магазине.",
  "faq_ans_villages": "Доставки в сёла сейчас нет. Оформите заказ на сайте и заберите его в магазине на ул. Иадзе №2и.",
  "faq_ans_who": "Я Nare AI — умный консультант Mini Market — могу ответить на вопросы о часах работы, самовывозе, оплате и товарах, а также помочь оформить заказ.",
  "faq_ans_greeting": "Здравствуйте! 👋 Чем могу помочь — часы работы, самовывоз, оплата или ищете конкретный товар?",
  "faq_quick_delivery": "Самовывоз",
  "recap_intro": "Спасибо, {name}! Ваш заказ: {count} товар(ов), {zone}. К оплате: {total} ₾. Нажмите кнопку ниже для подтверждения 👇",
  "marquee_item_1": "Заказ онлайн — самовывоз из магазина",
  "success_msg": "Готово! 🎉 Заказ принят, позвоним, как только соберём. Забрать можно в Ахалцихе, ул. Иадзе №2и. Спасибо, что вы с нами! 🙏"
 },
 "en": {
  "hero_subtitle": "Pick your products, chat with our AI assistant - and your order will be waiting for you at the store.",
  "feature_delivery_label": "Store pickup",
  "feature_delivery_value": "Free",
  "ticket_zone_label": "Pickup point",
  "ticket_zone_value": "Store, Iadze St. #2i",
  "ticket_fee_label": "Cost",
  "ticket_fee_value": "Free",
  "bill_delivery": "Store pickup:",
  "zone_pickup": "store pickup",
  "ask_delivery_time": "When would you like to pick up your order? (please specify your preferred time):",
  "ask_delivery_time_next_day": "It's night time, so your order will be ready tomorrow. Which time works best for you?",
  "ask_payment": "How would you like to pay: cash at the store or bank transfer?",
  "ask_change": "If paying cash, should we prepare change (from what amount)?",
  "outside_hours_notice": "🌙 We're outside working hours right now (10:00 - 17:00), but you can still place your order! It will be ready tomorrow, at the time you choose.",
  "faq_greeting": "Hi! 👋 I'm Nare AI. I can answer questions about working hours, store pickup, payment and more. How can I help?",
  "faq_ans_delivery": "We don't deliver right now: place your order on the site and pick it up at the store - Akhaltsikhe, Iadze St. #2i, daily 10:00-17:00. Pickup is free.",
  "faq_ans_free_delivery": "Store pickup is completely free - you just collect your order at the store.",
  "faq_ans_villages": "There is no village delivery right now. Place your order on the site and pick it up at the store on Iadze St. #2i.",
  "faq_ans_who": "I'm Nare AI, Mini Market's smart assistant - I can answer questions about hours, store pickup, payment and products, and help you place an order.",
  "faq_ans_greeting": "Hello! 👋 How can I help - working hours, store pickup, payment, or are you looking for a specific product?",
  "faq_quick_delivery": "Pickup",
  "recap_intro": "Thank you, {name}! Your order: {count} item(s), {zone}. Total to pay: {total} GEL. Tap the button below to confirm 👇",
  "marquee_item_1": "Order online - pick up at the store",
  "success_msg": "All done! 🎉 We've got your order and will call you as soon as it's ready. Pick-up: Akhaltsikhe, Iadze St. #2i. Thank you for choosing us! 🙏"
 },
 "hy": {
  "hero_subtitle": "Ընտրեք ապրանքները, գրեք մեր AI խորհրդատուին՝ և պատվերը ձեզ կսպասի խանութում։",
  "feature_delivery_label": "Վերցնել խանութից",
  "feature_delivery_value": "Անվճար",
  "ticket_zone_label": "Որտեղ վերցնել",
  "ticket_zone_value": "Խանութ, Իաձեի փ. 2ի",
  "ticket_fee_label": "Արժեք",
  "ticket_fee_value": "Անվճար",
  "bill_delivery": "Վերցնել խանութից՝",
  "zone_pickup": "վերցնել խանութից",
  "ask_delivery_time": "Երբ է ձեզ հարմար վերցնել պատվերը։ (նշեք նախընտրելի ժամը)՝",
  "ask_delivery_time_next_day": "Գիշեր է, ուստի պատվերը պատրաստ կլինի վաղը։ Ո՞ր ժամն է ձեզ հարմար։",
  "ask_payment": "Ինչպե՞ս եք նախատեսում վճարել՝ կանխիկ խանութում, թե բանկային փոխանցմամբ։",
  "ask_change": "Եթե վճարումը կանխիկ է, պատրաստե՞նք մանր (ո՞ր գումարից)։",
  "outside_hours_notice": "🌙 Այժմ ոչ աշխատանքային ժամ է (10:00 - 17:00), բայց կարող եք պատվեր կատարել։ Այն պատրաստ կլինի վաղը՝ ձեր ընտրած ժամին։",
  "faq_greeting": "Բարև։ 👋 Ես Nare AI-ն եմ։ Կարող եմ պատասխանել աշխատանքային ժամերի, խանութից վերցնելու, վճարման և այլ հարցերին։ Ինչով օգնեմ։",
  "faq_ans_delivery": "Այժմ առաքում չկա. պատվիրեք կայքում և վերցրեք խանութից՝ Ախալցխա, Իաձեի փ. 2ի, ամեն օր 10:00–17:00։ Խանութից վերցնելն անվճար է։",
  "faq_ans_free_delivery": "Խանութից վերցնելը լիովին անվճար է։",
  "faq_ans_villages": "Գյուղերում առաքում այժմ չկա։ Պատվիրեք կայքում և վերցրեք խանութից՝ Իաձեի փ. 2ի։",
  "faq_ans_who": "Ես Nare AI-ն եմ՝ Mini Market-ի խելացի խորհրդատուն՝ կարող եմ պատասխանել աշխատանքային ժամերի, վերցնելու, վճարման և ապրանքների մասին, ինչպես նաև օգնել պատվերի ձևակերպմանը։",
  "faq_ans_greeting": "Բարև։ 👋 Ինչո՞վ կարող եմ օգնել՝ աշխատանքային ժամեր, վերցնել խանութից, վճարում, թե կոնկրետ ապրանք։",
  "faq_quick_delivery": "Վերցնել խանութից",
  "recap_intro": "Շնորհակալություն, {name}։ Ձեր պատվերը՝ {count} միավոր, {zone}։ Վճարման ենթակա՝ {total} ₾։ Սեղմեք կոճակը հաստատելու համար 👇",
  "marquee_item_1": "Պատվիրեք առցանց՝ վերցրեք խանութից",
  "success_msg": "Պատրաստ է։ 🎉 Պատվերն ընդունված է, պատրաստ լինելուն պես կզանգենք։ Վերցնել՝ Ախալցխա, Իաձեի փ. 2ի։ Շնորհակալություն, որ մեզ հետ եք։ 🙏"
 },
 "tr": {
  "hero_subtitle": "Ürünleri seçin, AI danışmanımızla konuşun — siparişiniz mağazada sizi beklesin.",
  "feature_delivery_label": "Mağazadan teslim",
  "feature_delivery_value": "Ücretsiz",
  "ticket_zone_label": "Teslim yeri",
  "ticket_zone_value": "Mağaza, Iadze Cd. 2i",
  "ticket_fee_label": "Ücret",
  "ticket_fee_value": "Ücretsiz",
  "bill_delivery": "Mağazadan teslim:",
  "zone_pickup": "mağazadan teslim",
  "ask_delivery_time": "Siparişi ne zaman almak istersiniz? (tercih ettiğiniz zamanı yazın):",
  "ask_delivery_time_next_day": "Şu an gece, bu yüzden sipariş yarın hazır olacak. Hangi saat uygun?",
  "ask_payment": "Nasıl ödemeyi planlıyorsunuz: mağazada nakit mi, banka havalesi mi?",
  "ask_change": "Nakit ise bozuk para hazırlayalım mı (hangi tutardan)?",
  "outside_hours_notice": "🌙 Şu an çalışma saatleri dışında (10:00 - 17:00), ama yine de sipariş verebilirsiniz! Sipariş yarın, seçtiğiniz saatte hazır olacak.",
  "faq_greeting": "Merhaba! 👋 Ben Nare AI. Çalışma saatleri, mağazadan teslim, ödeme ve daha fazlası hakkında soru sorabilirsiniz. Nasıl yardımcı olayım?",
  "faq_ans_delivery": "Şu an kurye teslimatı yok: siteden sipariş verin ve mağazadan alın — Ahaltsihe, Iadze Cd. 2i, her gün 10:00–17:00. Mağazadan teslim ücretsizdir.",
  "faq_ans_free_delivery": "Mağazadan teslim tamamen ücretsizdir.",
  "faq_ans_villages": "Köylere teslimat şu an yok. Siteden sipariş verin ve mağazadan Iadze Cd. 2i'den alın.",
  "faq_ans_who": "Ben Nare AI, Mini Market'in akıllı danışmanıyım — çalışma saatleri, mağazadan teslim, ödeme ve ürünler hakkında soruları yanıtlayabilir, sipariş vermenize yardımcı olabilirim.",
  "faq_ans_greeting": "Merhaba! 👋 Nasıl yardımcı olabilirim — çalışma saatleri, mağazadan teslim, ödeme ya da belirli bir ürün?",
  "faq_quick_delivery": "Mağazadan teslim",
  "recap_intro": "Teşekkürler, {name}! Siparişiniz: {count} ürün, {zone}. Ödenecek: {total} ₾. Onaylamak için aşağıdaki düğmeye basın 👇",
  "marquee_item_1": "Online sipariş — mağazadan teslim",
  "success_msg": "Tamamdır! 🎉 Siparişinizi aldık, hazır olur olmaz sizi arayacağız. Teslim: Ahaltsihe, Iadze Cd. 2i. Bizi seçtiğiniz için teşekkürler! 🙏"
 },
 "zh": {
  "hero_subtitle": "选择商品，与我们的AI顾问聊天——订单将在店里等您。",
  "feature_delivery_label": "到店自提",
  "feature_delivery_value": "免费",
  "ticket_zone_label": "取货地点",
  "ticket_zone_value": "门店，Iadze街2i号",
  "ticket_fee_label": "费用",
  "ticket_fee_value": "免费",
  "bill_delivery": "到店自提：",
  "zone_pickup": "到店自提",
  "ask_delivery_time": "您想什么时候来取订单？（请填写希望的时间）：",
  "ask_delivery_time_next_day": "现在是夜间，订单将在明天备好。您方便哪个时间？",
  "ask_payment": "您打算如何付款：到店付现金还是银行转账？",
  "ask_change": "如果付现金，需要我们准备零钱吗（从多少金额起）？",
  "outside_hours_notice": "🌙 现在不是营业时间（10:00 - 17:00），但您仍可以下单！订单将在明天您选择的时间备好。",
  "faq_greeting": "您好！👋 我是Nare AI。我可以回答营业时间、到店自提、付款等问题。有什么可以帮您？",
  "faq_ans_delivery": "目前不提供送货：请在网站下单，然后到店自提——阿哈尔齐赫，Iadze街2i号，每天10:00–17:00。自提免费。",
  "faq_ans_free_delivery": "到店自提完全免费。",
  "faq_ans_villages": "目前不送货到村。请在网站下单，到Iadze街2i号的门店自提。",
  "faq_ans_who": "我是Nare AI，Mini Market的智能顾问，可以回答营业时间、到店自提、付款和商品问题，也可以帮您下单。",
  "faq_ans_greeting": "您好！👋 需要什么帮助——营业时间、到店自提、付款，还是想找具体商品？",
  "faq_quick_delivery": "到店自提",
  "recap_intro": "谢谢，{name}！您的订单：{count}件商品，{zone}。应付：{total} ₾。点击下方按钮确认 👇",
  "marquee_item_1": "线上下单——到店自提",
  "success_msg": "搞定啦！🎉 订单已收到，备好后马上给您打电话。取货地址：阿哈尔齐赫，Iadze街2i号。感谢您的选择！🙏"
 }
};
if (MM_PICKUP_ONLY && typeof translations !== 'undefined') {
    Object.keys(PICKUP_TEXTS).forEach(l => { if (translations[l]) Object.assign(translations[l], PICKUP_TEXTS[l]); });
}

let deliveryCost = MM_PICKUP_ONLY ? 0 : 3.00;

// Web3Forms delivers this order straight to the shop's inbox in the background.
const WEB3FORMS_ACCESS_KEY = "5c6ec571-bc5b-4d67-b235-26c5655fb970";

// Адрес сервера магазина (заказы в Telegram, панель цен и наличия).
// Пока пусто - сайт работает как раньше (заказы только на почту через Web3Forms).
// Когда сервер готов, впишите сюда адрес, например: "https://mm-api.duckdns.org"
const MM_API = "https://sgmarket-api.duckdns.org";
// true = заказ дополнительно дублируется на почту (запасной канал)
const MM_EMAIL_BACKUP = true;

// Delivery price within the city (edit this number to match your real cost, 3-5 GEL range).
const CITY_DELIVERY_PRICE = 4;

// Delivery price per village/community (temi) in Akhaltsikhe municipality.
// These are PLACEHOLDER numbers based only on the community list - EDIT them to your real
// per-village delivery cost (8-20 GEL range) before publishing. Village names are kept in
// Georgian in every language since they are official place names.
const VILLAGE_DELIVERY_PRICES = {
    "აგარა": 8,
    "კლდე": 9,
    "ანდრიაწმინდა": 10,
    "აწყური": 10,
    "მინაძე": 11,
    "საძელი": 12,
    "ელიაწმინდა": 12,
    "პამაჯი": 13,
    "სვირი": 14,
    "სხვილისი": 15,
    "ურავლი": 16,
    "ფერსა": 18,
    "წყალთბილა": 19,
    "წყრუთი": 20
};

// Time windows offered when an order is placed outside working hours - delivery
// for those orders happens the next day in one of these slots.
/* зимой (ноябрь-март) магазин закрывается в 17:00, летом (апрель-октябрь) в 18:00 */
function mmCloseHour() { const m = new Date().getMonth() + 1; return (m >= 4 && m <= 10) ? 18 : 17; }
const NEXT_DAY_SLOTS = ["10:00-12:00", "12:00-14:00", "14:00-16:00", "16:00-17:00"];

let collectedData = {
    fullName: "", personalId: "", mobile: "", zoneChoice: MM_PICKUP_ONLY ? "pickup" : "", village: "", cityAddress: "",
    floorCode: "", freshnessReq: "", breadType: "", allergyNotes: "", replacementPolicy: "",
    deliveryTime: "", paymentMethod: "", changeRequirement: ""
};

let stepIndex = -1;
let activeCategory = 'all';
let favoriteProducts = loadFavoritesFromStorage();

function loadFavoritesFromStorage() {
    try {
        const raw = localStorage.getItem('mm_favorites');
        if (raw) return new Set(JSON.parse(raw));
    } catch (e) {
        // localStorage unavailable - favorites just won't persist
    }
    return new Set();
}

function saveFavoritesToStorage() {
    try {
        localStorage.setItem('mm_favorites', JSON.stringify(Array.from(favoriteProducts)));
    } catch (e) {
        // ignore
    }
}

function toggleFavorite(btnEl, name) {
    if (favoriteProducts.has(name)) {
        favoriteProducts.delete(name);
        btnEl.classList.remove('active');
    } else {
        favoriteProducts.add(name);
        btnEl.classList.add('active');
    }
    const icon = btnEl.querySelector('i');
    if (icon) icon.className = favoriteProducts.has(name) ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
    btnEl.classList.remove('pulse');
    void btnEl.offsetWidth;
    btnEl.classList.add('pulse');
    saveFavoritesToStorage();

    // If the favorites view is currently active, removing one should update the grid live
    if (activeCategory === 'favorites') {
        applyProductFilters();
    }
}

// Lightweight keyword-based categorizer - the catalog has no category field, so a
// product's name decides its bucket. Order matters: first matching bucket wins.
// Разделы 18+ (алкоголь, табак): определяются по названию; владелец может задать раздел вручную в админке (MM_CATS).
window.MM_CATS = window.MM_CATS || {};
const RESTRICTED = ['alcohol', 'tobacco'];
const CATEGORY_RULES = [
    { code: 'tobacco', keys: ['სიგარეტ', 'თამბაქ', 'სიგარა', 'ტუტუნ', 'სანთებელა', 'ვინსტონ', 'მალბორო', 'პარლამენტ', 'კემელ', 'ბონდ', 'დავიდოფ', 'როტმან', 'ჩესტერ', 'იქოს', 'ჰითს', 'ტერეა', 'სიგარილ', 'cigarett', 'marlboro', 'winston', 'camel', 'parliament', 'kent', 'davidoff', 'rothmans', 'chesterfield', 'iqos', 'heets', 'terea', 'сигарет', 'табак', 'сигар'] },
    { code: 'alcohol', keys: ['ღვინო', 'ღვინის', 'არაყი', 'ჭაჭა', 'ლუდი', 'კონიაკ', 'ვისკი', 'შამპანური', 'ლიქიორ', 'ვერმუტ', 'რაქი', 'ჯინი', 'ტეკილა', 'რომი', 'სიდრი', 'ბრენდი', 'ჩაჩა', 'შუშხუნა', 'ბრენდ', 'wine', 'vodka', 'whisk', 'cognac', 'brandy', 'beer', 'champagne', 'liqueur', 'gin ', 'rum ', 'tequila', 'водка', 'вино', 'пиво', 'коньяк', 'виски', 'шампанск', 'ликёр', 'ликер', 'чача'] },
    { code: 'drinks', keys: ['წყალი', 'კოკ-კოლა', 'ფანტა', 'არაყი', 'ლუდი', 'წვენი', 'ენერგეტიკული', 'ყავა'] },
    { code: 'meat_dairy', keys: ['ხორც', 'ქათმის', 'ღორის', 'სუჯუხი', 'ბასტურმა', 'ხიზილალა', 'რძის', 'ერბო', 'სპრედი'] },
    { code: 'sweets', keys: ['შოკოლად', 'ვაფლი', 'ჩირის', 'მზესუმზირა', 'ჩიფსი'] },
    { code: 'spices', keys: ['სუნელი', 'ვანილი', 'ნიორი', 'კურკუმა', 'როზმარინი', 'რეჰანი', 'ბარბარისი'] },
    { code: 'household', keys: ['ტუალეტ', 'სარეცხის', 'საპონი', 'ასანთი', 'ხელთათმან', 'ხელსახოც', 'სალფეთქ', 'ტილო', 'ნაჭერი', 'საწმენდ'] }
];

// Returns the product name in the currently selected language when a translation
// exists (see products-i18n.js); otherwise falls back to the original Georgian
// name from products.json. Georgian itself always uses the original name.
// Состав товара (вводит владелец в админке по этикетке; показывается только если заполнен)
const MM_COMP_LABEL = {ka:'შემადგენლობა', ru:'Состав', en:'Ingredients', hy:'Բաղադրություն', tr:'İçindekiler', zh:'成分'};
function mmEsc(x) { return String(x).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function mmCompHtml(name) {
    const info = window.PRODUCT_INFO && window.PRODUCT_INFO[name];
    if (!info || !info.composition) return '';
    return `<details class="comp"><summary>${MM_COMP_LABEL[currentLang] || MM_COMP_LABEL.ru}</summary><div>${mmEsc(info.composition)}</div></details>`;
}

function getProductDisplayName(name) {
    if (currentLang === 'ka') return name;
    if (typeof PRODUCT_NAME_TRANSLATIONS === 'undefined') return name;
    const entry = PRODUCT_NAME_TRANSLATIONS[name];
    return (entry && entry[currentLang]) ? entry[currentLang] : name;
}

// Returns a small flag-badge <span> for a product's country of origin (see
// products-origin.js), or an empty string when no origin is confirmed for it.
function getOriginBadgeHtml(name) {
    if (typeof PRODUCT_ORIGIN === 'undefined' || typeof COUNTRY_INFO === 'undefined') return '';
    const code = PRODUCT_ORIGIN[name];
    if (!code) return '';
    const info = COUNTRY_INFO[code];
    if (!info) return '';
    const label = info[currentLang] || info.en;
    return `<span class="origin-badge" title="${label}">${info.flag}</span>`;
}

function categorize(name) {
    const forced = window.MM_CATS && window.MM_CATS[name];
    if (forced === 'normal') {
        // владелец явно указал «обычный товар»: пропускаем правила 18+
        const n0 = name.toLowerCase();
        for (const rule of CATEGORY_RULES) { if (RESTRICTED.indexOf(rule.code) < 0 && rule.keys.some(k => n0.includes(k))) return rule.code; }
        return 'pantry';
    }
    if (forced === 'alcohol' || forced === 'tobacco') return forced;
    const n = name.toLowerCase();
    for (const rule of CATEGORY_RULES) {
        if (rule.keys.some(k => n.includes(k))) return rule.code;
    }
    return 'pantry';
}

function applyProductFilters() {
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const sortMode = sortSelect ? sortSelect.value : 'default';

    let list = allProducts;
    list = (activeCategory === 'soon') ? list.filter(p => p.soon) : list.filter(p => !p.soon);
    const ageOk = window.mmAgeOk && window.mmAgeOk();
    if (RESTRICTED.indexOf(activeCategory) < 0 && !ageOk) {
        list = list.filter(p => RESTRICTED.indexOf(categorize(p.name)) < 0);
    }
    if (activeCategory === 'favorites') {
        list = list.filter(p => favoriteProducts.has(p.name));
    } else if (activeCategory !== 'all' && activeCategory !== 'soon') {
        list = list.filter(p => categorize(p.name) === activeCategory);
    }
    if (query) {
        list = list.filter(p => p.name.toLowerCase().includes(query));
    }

    list = list.slice();
    if (sortMode === 'name') {
        list.sort((a, b) => a.name.localeCompare(b.name, 'ka'));
    } else if (sortMode === 'price_low') {
        list.sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price_high') {
        list.sort((a, b) => b.price - a.price);
    }

    renderProducts(list);
}

document.addEventListener("DOMContentLoaded", () => {
    // 0. Restore any cart saved from a previous visit
    loadCartFromStorage();
    updateCartUI();

    // 1. Fetch JSON products
    fetch('products.json?t=' + new Date().getTime())
        .then(res => res.json())
        .then(data => {
            allProducts = data;
            renderProducts(allProducts);
            loadOverrides();
        })
        .catch(err => {
            console.error("Error loading products:", err);
            document.getElementById('product-list').innerHTML = `<p style="color:red; grid-column:1/-1; text-align:center;">${t('products_load_error')}</p>`;
        });

    // 2. Search
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', applyProductFilters);
    }

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', applyProductFilters);
    }

    // 2b. Category chips
    document.querySelectorAll('.category-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const wanted = chip.getAttribute('data-category');
            if (RESTRICTED.indexOf(wanted) >= 0 && !(window.mmAgeOk && window.mmAgeOk()) && window.mmAgeGate) {
                window.mmAgeGate(function () { chip.click(); });
                return;
            }
            document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            activeCategory = wanted;
            applyProductFilters();
        });
    });

    // 3. Listeners
    document.getElementById('open-cart-btn').addEventListener('click', openCheckoutModal);
    document.getElementById('close-modal-btn').addEventListener('click', closeCheckoutModal);
    document.getElementById('copy-iban-btn').addEventListener('click', copyIBAN);
    document.getElementById('ai-send-btn').addEventListener('click', handleUserResponse);
    document.getElementById('ai-user-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserResponse();
    });
    document.getElementById('submit-order-btn').addEventListener('click', sendFinalOrder);

    // 4. Keep the chat input visible above the mobile on-screen keyboard
    const chatInputEl = document.getElementById('ai-user-input');
    chatInputEl.addEventListener('focus', () => {
        setTimeout(() => {
            chatInputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
    });

    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', () => {
            const modal = document.getElementById('checkout-modal');
            if (modal.classList.contains('show') && document.activeElement === chatInputEl) {
                chatInputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

    // 5. Playful logo bounce on tap/click
    const logoIcon = document.querySelector('.brand-logo .logo-icon');
    const brandLogo = document.querySelector('.brand-logo');
    if (brandLogo && logoIcon) {
        brandLogo.addEventListener('click', () => {
            logoIcon.classList.remove('logo-bump');
            void logoIcon.offsetWidth;
            logoIcon.classList.add('logo-bump');
        });
    }

    // 6. Site-wide Smart AI Assistant (FAQ chat, available on every page load)
    initSmartAssistant();

    // 6b. Dark mode toggle (persisted; defaults to the visitor's system preference)
    initThemeToggle();

    // 6c. "/" keyboard shortcut jumps to search
    initSearchShortcut();

    // 6d. Matrix-style code rain behind the hero
    initMatrixRain();

    // 7. Header gains a touch more depth once the page scrolls
    const mainHeader = document.querySelector('.main-header');
    const backToTopBtn = document.getElementById('back-to-top-btn');
    if (mainHeader || backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (mainHeader) mainHeader.classList.toggle('scrolled', window.scrollY > 12);
            if (backToTopBtn) backToTopBtn.classList.toggle('visible', window.scrollY > 500);
        }, { passive: true });
    }
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 8. Material-style ripple feedback on every primary button
    attachRippleEffect('.add-to-cart-btn, .cart-btn, .confirm-order-btn, .chat-choice-btn, .qty-btn, .lang-btn, .faq-fab, .send-btn, .chat-select-confirm, .theme-toggle-btn, .back-to-top-btn');

    // 9. Dark mode toggle: handled by initThemeToggle() (a second handler here made the button toggle twice = do nothing)
});

function attachRippleEffect(selector) {
    document.addEventListener('click', (e) => {
        const btn = e.target.closest(selector);
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
    });
}

function lowStockLabel(n) {
    const m = { ka: 'დარჩა: ', en: 'Left: ', ru: 'Осталось: ', hy: 'Մնացել է՝ ', tr: 'Kaldı: ', zh: '仅剩：' };
    return (m[currentLang] || m.en) + n;
}

function renderProducts(products) {
    window.__rendered = products || [];
    const container = document.getElementById('product-list');
    container.innerHTML = '';

    const countEl = document.getElementById('product-count');
    if (countEl) countEl.textContent = products ? products.length : 0;

    if (!products || products.length === 0) {
        container.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding: 40px; color:#888;">${t('products_not_found')}</p>`;
        return;
    }

    products.forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'product-card' + (item.soldout ? ' sold-out' : '') + (item.soon ? ' coming-soon' : '');
        if (item.soldout) card.style.opacity = '0.55';
        const safeName = item.name.replace(/'/g, "\\'");
        const displayName = getProductDisplayName(item.name);
        const originBadge = getOriginBadgeHtml(item.name);
        const isFav = favoriteProducts.has(item.name);
        card.innerHTML = `
            <button type="button" class="favorite-btn${isFav ? ' active' : ''}" onclick="toggleFavorite(this, '${safeName}')" aria-label="Favorite">
                <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
            </button>
            <div class="product-img-wrapper">
                <img src="${item.imageUrl}" alt="${displayName}" onerror="this.src='https://via.placeholder.com/180?text=Mini+Market'">
            </div>
            ${originBadge}
            ${item.oldPrice ? `<div style="position:absolute;top:8px;left:8px;background:#ef4444;color:#fff;font-weight:800;font-size:12px;padding:3px 8px;border-radius:8px;z-index:2">🔥 -${Math.round((1 - item.price / item.oldPrice) * 100)}%</div>` : ''}
            ${item.soon ? `<div class="soon-badge" style="position:absolute;top:8px;left:8px;background:#f59e0b;color:#fff;font-weight:800;font-size:12px;padding:3px 9px;border-radius:8px;z-index:2">⏳ ${(item.soon && item.soon !== '1') ? mmEsc(item.soon) : t('soon_label')}</div>` : ''}
            <div class="product-title">${displayName}</div>
            ${mmCompHtml(item.name)}
            ${(!item.soldout && item.stock !== null && item.stock !== undefined && item.stock <= 5) ? `<div style="color:#fbbf24;font-size:12px;font-weight:700;text-align:center;margin:2px 0">${lowStockLabel(item.stock)}</div>` : ''}
            ${item.soon ? '' : `<div class="qty-stepper">
                <button type="button" class="qty-btn" onclick="adjustQty(${i}, -1)">-</button>
                <span class="qty-value" id="qty-${i}">1</span>
                <button type="button" class="qty-btn" onclick="adjustQty(${i}, 1)">+</button>
            </div>`}
            <div class="product-footer">
                <div class="product-price">${(item.soon && !Number(item.price)) ? '' : item.oldPrice ? `<s style="opacity:.6;font-size:.75em;margin-right:4px">${Number(item.oldPrice).toFixed(2)}</s><span style="color:#f87171">${Number(item.price).toFixed(2)} ₾</span>` : `${Number(item.price).toFixed(2)} ₾`}</div>
                ${item.soon ? `<button type="button" class="add-to-cart-btn soon-btn" disabled>⏳ ${t('soon_label')}</button>` : `<button type="button" class="add-to-cart-btn"${item.soldout ? ' disabled' : ''} onclick="addToCartWithQty(this, ${i}, '${safeName}', ${item.price})">
                    ${item.soldout ? soldOutLabel() : `<i class="fa-solid fa-cart-plus"></i> ${t('add_to_cart_btn')}`}
                </button>`}
            </div>
        `;
        container.appendChild(card);
    });
}

function adjustQty(i, delta) {
    const span = document.getElementById('qty-' + i);
    if (!span) return;
    let val = parseInt(span.innerText, 10) + delta;
    if (val < 1) val = 1;
    if (val > 99) val = 99;
    const it = (window.__rendered || [])[i];
    if (it && it.stock !== null && it.stock !== undefined && it.stock > 0 && val > it.stock) val = it.stock;
    span.innerText = val;
}

function addToCartWithQty(btnEl, i, name, price) {
    const span = document.getElementById('qty-' + i);
    const qtyToAdd = span ? parseInt(span.innerText, 10) : 1;
    addToCart(name, price, qtyToAdd);
    if (span) span.innerText = 1;

    if (btnEl) {
        btnEl.classList.remove('added-flash');
        void btnEl.offsetWidth; // restart animation if clicked again quickly
        btnEl.classList.add('added-flash');
        setTimeout(() => btnEl.classList.remove('added-flash'), 500);
    }

    showToast(`${name} \u2014 ${t('toast_added')}`, 'success');
}

function addToCart(name, price, qty = 1) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ name: name, price: Number(price), qty: qty });
    }
    updateCartUI();
}

function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    const badge = document.getElementById('cart-count');
    badge.innerText = totalQty;
    document.getElementById('cart-total-header').innerText = subtotal.toFixed(2);

    badge.classList.remove('badge-pop');
    void badge.offsetWidth;
    badge.classList.add('badge-pop');

    saveCartToStorage();
}

// Cart persistence - so a page refresh or a returning visitor doesn't lose their basket.
function saveCartToStorage() {
    try {
        localStorage.setItem('mm_cart', JSON.stringify(cart));
    } catch (e) { /* storage unavailable - fail silently, cart still works for this session */ }
}

function loadCartFromStorage() {
    try {
        const saved = localStorage.getItem('mm_cart');
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) cart = parsed;
        }
    } catch (e) { /* ignore corrupt/blocked storage */ }
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let currentDelivery = deliveryCost;

    if (subtotal >= 250 || cart.length === 0 || MM_PICKUP_ONLY) {
        currentDelivery = 0;
    }

    const finalTotal = subtotal + currentDelivery;

    document.getElementById('subtotal-price').innerText = subtotal.toFixed(2);
    document.getElementById('delivery-price').innerText = currentDelivery.toFixed(2);
    document.getElementById('final-price').innerText = finalTotal.toFixed(2);

    const hint = document.getElementById('free-delivery-hint');
    if (MM_PICKUP_ONLY) {
        const line = document.getElementById('delivery-price');
        if (line && line.closest('.bill-line')) line.closest('.bill-line').style.display = 'none';
        if (hint) hint.classList.add('hidden');
    } else if (hint) {
        if (subtotal <= 0) {
            hint.classList.add('hidden');
            hint.classList.remove('reached');
            hint.textContent = '';
        } else if (subtotal >= 250) {
            hint.classList.remove('hidden');
            hint.classList.add('reached');
            hint.textContent = t('free_delivery_reached');
        } else {
            hint.classList.remove('hidden');
            hint.classList.remove('reached');
            hint.textContent = t('free_delivery_progress').replace('{amount}', (250 - subtotal).toFixed(2));
        }
    }
}

function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; padding:30px; color:#888;">${t('cart_empty')}</p>`;
        return;
    }

    cart.forEach((item, i) => {
        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.innerHTML = `
            <div>
                <strong>${getProductDisplayName(item.name)}</strong><br>
                <small>${item.price.toFixed(2)} ₾ x ${item.qty}</small>
            </div>
            <div>
                <button onclick="changeQty(${i}, -1)">-</button>
                <span style="margin:0 5px;">${item.qty}</span>
                <button onclick="changeQty(${i}, 1)">+</button>
            </div>
        `;
        container.appendChild(row);
    });
}

function changeQty(index, delta) {
    if (cart[index]) {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) cart.splice(index, 1);
        renderCartItems();
        updateCartTotals();
        updateCartUI();
    }
}

function isWorkingHours() {
    const now = new Date();
    const hour = now.getHours();
    return hour >= 10 && hour < mmCloseHour();
}

// ================= AI Modal Flow =================
function openCheckoutModal() {
    if (cart.length === 0) {
        showToast(t('cart_empty_alert'), 'warn');
        return;
    }

    deliveryCost = MM_PICKUP_ONLY ? 0 : CITY_DELIVERY_PRICE;
    renderCartItems();
    updateCartTotals();

    const modal = document.getElementById('checkout-modal');
    modal.classList.add('show');

    document.getElementById('ai-messages-box').innerHTML = '';

    const submitBtn = document.getElementById('submit-order-btn');
    submitBtn.classList.add('hidden');
    submitBtn.disabled = false;
    submitBtn.innerHTML = `<i class="fa-solid fa-check"></i> ${t('submit_btn')}`;

    const progressBar = document.getElementById('checkout-progress-bar');
    if (progressBar) progressBar.style.width = '0%';

    // reset collected data / flow state for a fresh order
    collectedData = {
        fullName: "", personalId: "", mobile: "", zoneChoice: MM_PICKUP_ONLY ? "pickup" : "", village: "", cityAddress: "",
        floorCode: "", freshnessReq: "", breadType: "", allergyNotes: "", replacementPolicy: "",
        deliveryTime: "", paymentMethod: "", changeRequirement: ""
    };
    stepIndex = -1;

    if (!isWorkingHours()) {
        appendAIMessage(t('outside_hours_notice'), 'bot');
    }

    stepIndex = findNextStepIndex(-1);
    renderStep(stepIndex);
}

function closeCheckoutModal() {
    document.getElementById('checkout-modal').classList.remove('show');
}

// ---- step definitions ----
// kind: 'text' (typed answer with optional validate/format),
//       'choice' (tap one of a few buttons),
//       'select' (dropdown - used for the village list)
// promptKey / errorKey reference the translations dictionary so the flow follows
// whichever language the customer picked with the GE/EN/RU/AM switcher.
const steps = [
    {
        id: "fullName", kind: "text",
        promptKey: "greet"
    },
    {
        id: "mobile", kind: "text",
        promptKey: "ask_mobile",
        validate: (input) => {
            const clean = input.replace(/\D/g, '');
            const num = clean.startsWith('995') ? clean.slice(3) : clean;
            if (num.length !== 9) return t('err_mobile');
            return null;
        },
        format: (input) => {
            const clean = input.replace(/\D/g, '');
            return clean.startsWith('995') ? clean.slice(3) : clean;
        }
    },
    {
        id: "zoneChoice", kind: "choice",
        promptKey: "ask_zone",
        showIf: () => !MM_PICKUP_ONLY,
        optionCodes: ["city", "village"],
        onAnswer: (code) => {
            collectedData.zoneChoice = code;
            if (code === "city") {
                deliveryCost = CITY_DELIVERY_PRICE;
                updateCartTotals();
            }
            // village price gets set at the next step
        }
    },
    {
        id: "village", kind: "select",
        promptKey: "ask_village",
        showIf: () => collectedData.zoneChoice === "village",
        options: Object.keys(VILLAGE_DELIVERY_PRICES).map(name => ({
            value: name,
            label: `${name} \u2014 ${VILLAGE_DELIVERY_PRICES[name]} \u20be`
        })),
        onAnswer: (value) => {
            collectedData.village = value;
            deliveryCost = VILLAGE_DELIVERY_PRICES[value] || 10;
            updateCartTotals();
        }
    },
    {
        id: "cityAddress", kind: "text",
        promptKey: "ask_city_address",
        showIf: () => collectedData.zoneChoice === "city",
        validate: (input) => {
            if (input.trim().length < 4) return t('err_address_short');
            return null;
        }
    },
    { id: "floorCode", kind: "text", promptKey: "ask_floor_code", showIf: () => !MM_PICKUP_ONLY },
    {
        id: "paymentMethod", kind: "choice", promptKey: "ask_payment_choice",
        optionCodes: ["cash", "bank"],
        labelOf: code => mmPayText(code),
        onAnswer: (code) => {
            collectedData.paymentMethod = code === 'bank' ? 'საბანკო გადარიცხვა (bank transfer)' : 'ნაღდი მაღაზიაში (cash in store)';
            if (code === 'bank') setTimeout(() => appendAIMessage(mmBankText(), 'bot'), 200);
        }
    }
];

const MM_BANKS = [
    ['TBC BANK', 'GE49TB7564245064300048'],
    ['BANK OF GEORGIA', 'GE30BG0000000605352438'],
    ['LIBERTY BANK', 'GE46LB0711133103178000']
];
const MM_PAY_TX = {
    ka: { cash: 'ნაღდი — მაღაზიაში', bank: 'საბანკო გადარიცხვა', ask: 'და ბოლო კითხვა 🙂 როგორ გინდათ გადახდა — მაღაზიაში ნაღდით თუ გადარიცხვით?', head: 'საბანკო რეკვიზიტები (გადარიცხვისას მიუთითეთ თქვენი სახელი და ტელეფონი):' },
    ru: { cash: 'Наличными в магазине', bank: 'Банковский перевод', ask: 'И последний вопрос 🙂 Как вам удобнее оплатить — наличными в магазине или переводом?', head: 'Банковские реквизиты (в комментарии укажите имя и телефон):' },
    en: { cash: 'Cash in store', bank: 'Bank transfer', ask: 'Last question 🙂 How would you like to pay — cash in store or bank transfer?', head: 'Bank details (please add your name and phone in the comment):' },
    hy: { cash: 'Կանխիկ խանութում', bank: 'Բանկային փոխանցում', ask: 'Վերջին հարցը 🙂 Ինչպե՞ս եք ուզում վճարել՝ կանխիկ խանութում, թե՞ բանկային փոխանցմամբ։', head: 'Բանկային տվյալներ (մեկնաբանության մեջ նշեք անունը և հեռախոսը)՝' },
    tr: { cash: 'Mağazada nakit', bank: 'Banka havalesi', ask: 'Son soru 🙂 Nasıl ödemek istersiniz — mağazada nakit mi, banka havalesi mi?', head: 'Banka bilgileri (açıklamaya ad ve telefon yazın):' },
    zh: { cash: '到店付现金', bank: '银行转账', ask: '最后一个问题 🙂 您想怎么付款——到店付现金，还是银行转账？', head: '银行信息（备注请写姓名和电话）：' }
};
function mmPayTx() { return MM_PAY_TX[currentLang] || MM_PAY_TX.en; }
function mmPayText(code) { return mmPayTx()[code]; }
function mmBankText() { return mmPayTx().head + '\n\n' + MM_BANKS.map(b => b[0] + '\n' + b[1]).join('\n\n'); }

function findNextStepIndex(fromIndex) {
    let i = fromIndex + 1;
    while (i < steps.length) {
        const s = steps[i];
        if (!s.showIf || s.showIf()) return i;
        i++;
    }
    return steps.length;
}

function updateCheckoutProgress(idx) {
    const bar = document.getElementById('checkout-progress-bar');
    if (!bar) return;
    const visible = [];
    steps.forEach((s, i) => { if (!s.showIf || s.showIf()) visible.push(i); });
    const position = visible.indexOf(idx);
    const total = visible.length;
    const pct = total > 0 ? Math.min(100, Math.round(((position + 1) / total) * 100)) : 0;
    bar.style.width = pct + '%';
}

function renderStep(idx) {
    if (idx >= steps.length) {
        updateCheckoutProgress(steps.length - 1);
        const bar = document.getElementById('checkout-progress-bar');
        if (bar) bar.style.width = '100%';
        finishFlow();
        return;
    }
    const step = steps[idx];
    updateCheckoutProgress(idx);

    if (step.remindBefore) {
        appendAIMessage(t('remind_visit'), 'bot');
    }

    appendAIMessage(step.promptKey === 'ask_payment_choice' ? mmPayTx().ask : t(step.promptKey), 'bot');

    if (step.kind === "text") {
        document.getElementById('ai-input-wrapper').classList.remove('hidden');
        document.getElementById('ai-user-input').focus();
    } else if (step.kind === "choice") {
        document.getElementById('ai-input-wrapper').classList.add('hidden');
        renderChoiceButtons(step);
    } else if (step.kind === "select") {
        document.getElementById('ai-input-wrapper').classList.add('hidden');
        renderSelectStep(step);
    }
}

function advanceFlow() {
    stepIndex = findNextStepIndex(stepIndex);
    setTimeout(() => renderStep(stepIndex), 450);
}

function finishFlow() {
    appendAIMessage(buildRecapMessage(), 'bot');
    document.getElementById('ai-input-wrapper').classList.add('hidden');
    document.getElementById('submit-order-btn').classList.remove('hidden');
}

function buildRecapMessage() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const finalDelivery = subtotal >= 250 ? 0 : deliveryCost;
    const total = subtotal + finalDelivery;
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const zoneText = MM_PICKUP_ONLY ? t('zone_pickup') : (collectedData.zoneChoice === "village" ? collectedData.village : t('zone_city'));

    const restrictedInCart = cart.some(i => RESTRICTED.indexOf(categorize(i.name)) >= 0);
    return (restrictedInCart ? t('age_note') + '\n\n' : '') + t('recap_intro')
        .replace('{name}', collectedData.fullName || '')
        .replace('{count}', itemCount)
        .replace('{zone}', zoneText)
        .replace('{total}', total.toFixed(2));
}

function renderChoiceButtons(step) {
    const box = document.getElementById('ai-messages-box');
    const wrap = document.createElement('div');
    wrap.className = 'chat-choice-row';
    step.optionCodes.forEach(code => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chat-choice-btn';
        btn.innerText = step.labelOf ? step.labelOf(code) : t('zone_' + code);
        btn.addEventListener('click', () => {
            wrap.remove();
            appendAIMessage(step.labelOf ? step.labelOf(code) : t('zone_' + code), 'user');
            if (step.onAnswer) step.onAnswer(code);
            advanceFlow();
        });
        wrap.appendChild(btn);
    });
    box.appendChild(wrap);
    box.scrollTop = box.scrollHeight;
}

function renderSelectStep(step) {
    const box = document.getElementById('ai-messages-box');
    const wrap = document.createElement('div');
    wrap.className = 'chat-select-row';

    const select = document.createElement('select');
    select.className = 'chat-select';
    step.options.forEach(opt => {
        const optionEl = document.createElement('option');
        optionEl.value = opt.value;
        optionEl.innerText = opt.label;
        select.appendChild(optionEl);
    });

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'chat-select-confirm';
    confirmBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
    confirmBtn.addEventListener('click', () => {
        const value = select.value;
        const chosen = step.options.find(o => o.value === value);
        wrap.remove();
        appendAIMessage(chosen ? chosen.label : value, 'user');
        if (step.onAnswer) step.onAnswer(value);
        advanceFlow();
    });

    wrap.appendChild(select);
    wrap.appendChild(confirmBtn);
    box.appendChild(wrap);
    box.scrollTop = box.scrollHeight;
}

function handleUserResponse() {
    const inputEl = document.getElementById('ai-user-input');
    const userText = inputEl.value.trim();
    if (!userText) return;

    const step = steps[stepIndex];
    if (!step || step.kind !== "text") return;

    if (step.validate) {
        const errorMsg = step.validate(userText);
        if (errorMsg) {
            appendAIMessage(userText, 'user');
            inputEl.value = '';
            setTimeout(() => {
                appendAIMessage(errorMsg, 'bot error');
            }, 300);
            return;
        }
    }

    appendAIMessage(userText, 'user');
    inputEl.value = '';

    let finalVal = userText;
    if (step.format) finalVal = step.format(userText);
    collectedData[step.id] = finalVal;
    if (step.onAnswer) step.onAnswer(finalVal);

    advanceFlow();
}

function appendAIMessage(text, sender) {
    const box = document.getElementById('ai-messages-box');
    const div = document.createElement('div');
    div.className = `chat-bubble ${sender}`;
    div.innerText = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

// Ссылка на страницу статуса заказа (только если заказ дошёл до нашего сервера).
function appendTrackLink() {
    try {
        const last = JSON.parse(localStorage.getItem('mm_last_order') || 'null');
        if (!last || !last.id) return;
        const box = document.getElementById('ai-messages-box');
        const div = document.createElement('div');
        div.className = 'chat-bubble bot';
        const labels = { ka: 'შეკვეთის სტატუსი', en: 'Track your order', ru: 'Статус заказа', hy: 'Պատվերի կարգավիճակ', tr: 'Sipariş durumu', zh: '订单状态' };
        const a = document.createElement('a');
        a.href = 'track.html?id=' + encodeURIComponent(last.id) + '&phone=' + encodeURIComponent(last.phone);
        a.textContent = '📦 №' + last.id + ' — ' + (labels[currentLang] || labels.en);
        a.style.cssText = 'color:inherit;font-weight:700;text-decoration:underline';
        div.appendChild(a);
        box.appendChild(div);
        box.scrollTop = box.scrollHeight;
    } catch (e) { /* ignore */ }
}

function copyIBAN() {
    const iban = document.getElementById('iban-code').innerText;
    navigator.clipboard.writeText(iban).then(() => {
        showToast(t('iban_copied_alert'), 'success');
    });
}

// Elegant toast notification - replaces native alert() popups.
function showToast(message, type) {
    const container = document.getElementById('toast-container');
    if (!container) { console.log(message); return; }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type || 'info'}`;
    const icon = type === 'success' ? 'fa-circle-check' : (type === 'warn' ? 'fa-triangle-exclamation' : 'fa-circle-info');
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

// The order message emailed to the shop always stays in Georgian - that's for the
// shop owner reading it, regardless of which language the customer used on the site.
function buildOrderMessage() {
    const itemsText = cart.map(i => `• ${i.name} - ${i.qty}ც (${(i.price * i.qty).toFixed(2)}₾)`).join('\n');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let finalDelivery = subtotal >= 250 ? 0 : deliveryCost;
    const finalTotal = subtotal + finalDelivery;

    const zoneDisplay = MM_PICKUP_ONLY ? "თვითგატანა (მაღაზიიდან)" : (collectedData.zoneChoice === "village"
        ? `სოფელი/თემი: ${collectedData.village}`
        : "ქალაქი");

    const addressDisplay = MM_PICKUP_ONLY ? "მაღაზიიდან გატანა" : (collectedData.zoneChoice === "village"
        ? `${collectedData.village} (იხ. ზონა)`
        : collectedData.cityAddress);

    return (
`🛒 ახალი შეკვეთა MINI MARKET-ში
----------------------------------
👤 მყიდველი: ${collectedData.fullName}
📞 ტელეფონი: +995${collectedData.mobile}
🌐 ზონა: ${zoneDisplay}
📍 მისამართი: ${addressDisplay}

📦 პროდუქცია:
${itemsText}

💰 პროდუქცია: ${subtotal.toFixed(2)} ₾
🚚 მიწოდება: ${finalDelivery.toFixed(2)} ₾
✅ სულ ჯამი: ${finalTotal.toFixed(2)} ₾

• გადახდის მეთოდი: ${collectedData.paymentMethod}`
    );
}

// Sends the finished order to the shop's inbox in the background via Web3Forms.
// The customer never sees where it goes — they only see the confirmation message below.
async function submitOrderToEmail(message) {
    if (MM_API) {
        const apiOk = await submitOrderToApi();
        if (apiOk && !MM_EMAIL_BACKUP) return true;
        const mailOk = await submitOrderToEmailOnly(message);
        return apiOk || mailOk;
    }
    return submitOrderToEmailOnly(message);
}

// ---- Сервер магазина: цены/наличие и приём заказов ----
function soldOutLabel() {
    const m = { ka: 'ამოიწურა', en: 'Sold out', ru: 'Нет в наличии', hy: 'Սպառվել է', tr: 'Tükendi', zh: '已售罄' };
    return m[currentLang] || m.en;
}

// Подтягивает с сервера изменённые цены, скрытые товары и товары "нет в наличии".
// Если сервер недоступен - сайт просто работает с products.json.
async function loadOverrides() {
    if (!MM_API) return;
    try {
        // Если сервер недоступен, показываем последние сохранённые данные (добавленные товары не пропадают)
        let data = null;
        try {
            const ctl = new AbortController();
            const timer = setTimeout(() => ctl.abort(), 4000);
            const res = await fetch(MM_API + '/api/overrides', { signal: ctl.signal });
            clearTimeout(timer);
            data = await res.json();
            if (data && data.items) { try { localStorage.setItem('mm_ovr', JSON.stringify(data)); } catch (e2) { } }
        } catch (e1) {
            try { data = JSON.parse(localStorage.getItem('mm_ovr') || 'null'); } catch (e3) { data = null; }
        }
        if (!data) return;
        window.MM_CATS = data.cats || {};
        try { const sc = document.querySelector('.category-chip[data-category="soon"]'); if (sc) sc.style.display = (data.added || []).some(a => a.soon) ? '' : 'none'; } catch (e) { }
        const ov = data.items || {};
        const hasStock = v => v !== null && v !== undefined;
        allProducts = allProducts
            .filter(p => !(ov[p.name] && ov[p.name].hidden))
            .map(p => {
                const o = ov[p.name];
                if (!o) return p;
                const regular = (o.price !== null && o.price !== undefined) ? Number(o.price) : p.price;
                const onSale = o.sale && Number(o.sale) > 0 && Number(o.sale) < regular;
                return Object.assign({}, p, {
                    price: onSale ? Number(o.sale) : regular,
                    oldPrice: onSale ? regular : null,
                    saleUntil: onSale ? (o.sale_until || '') : '',
                    stock: hasStock(o.stock) ? Number(o.stock) : null,
                    soldout: !!o.soldout || (hasStock(o.stock) && Number(o.stock) <= 0)
                });
            });
        // Товары, добавленные владельцем через панель
        const known = new Set(allProducts.map(p => p.name));
        (data.added || []).forEach(a => {
            if (known.has(a.name)) return;
            allProducts.unshift({
                soon: a.soon || '',
                name: a.name,
                price: (a.sale && Number(a.sale) < Number(a.price)) ? Number(a.sale) : Number(a.price),
                oldPrice: (a.sale && Number(a.sale) < Number(a.price)) ? Number(a.price) : null,
                saleUntil: a.sale_until || '',
                imageUrl: a.image ? (a.image.charAt(0) === '/' ? MM_API + a.image : a.image) : 'https://via.placeholder.com/180?text=Mini+Market',
                stock: hasStock(a.stock) ? Number(a.stock) : null,
                soldout: !!a.soldout || (hasStock(a.stock) && Number(a.stock) <= 0)
            });
        });
        applyProductFilters();
    } catch (e) {
        console.warn('overrides unavailable', e);
    }
}

async function submitOrderToApi() {
    try {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const delivery = subtotal >= 250 ? 0 : deliveryCost;
        const village = collectedData.zoneChoice === 'village';
        const extra = 'გადახდა: ' + collectedData.paymentMethod;
        const res = await fetch(MM_API + '/api/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: collectedData.fullName,
                phone: collectedData.mobile,
                zone: MM_PICKUP_ONLY ? 'თვითგატანა (PICKUP)' : (village ? ('სოფელი/თემი: ' + collectedData.village) : 'ქალაქი'),
                address: MM_PICKUP_ONLY ? 'მაღაზიიდან გატანა' : (village ? collectedData.village : collectedData.cityAddress),
                items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
                delivery: delivery,
                extra: extra,
                vid: (window.mmVid ? window.mmVid() : '')
            })
        });
        const result = await res.json();
        if (result.ok && result.id) {
            try {
                localStorage.setItem('mm_last_order', JSON.stringify({ id: result.id, phone: collectedData.mobile }));
            } catch (e) { /* ignore */ }
        }
        return !!result.ok;
    } catch (err) {
        console.error('Order API error:', err);
        return false;
    }
}

async function submitOrderToEmailOnly(message) {
    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: "ახალი შეკვეთა — Mini Market",
                from_name: collectedData.fullName || "Mini Market საიტი",
                message: message
            })
        });
        const result = await response.json();
        console.log("Web3Forms response:", response.status, result);
        return !!result.success;
    } catch (err) {
        console.error("Order submit error:", err);
        return false;
    }
}

async function sendFinalOrder() {
    const btn = document.getElementById('submit-order-btn');
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${t('submit_btn_sending')}`;

    const message = buildOrderMessage();
    const success = await submitOrderToEmail(message);

    if (success) {
        appendAIMessage(t('success_msg'), 'bot');
        if (/bank transfer/.test(collectedData.paymentMethod || '')) appendAIMessage(mmBankText(), 'bot');
        appendTrackLink();
        btn.classList.add('hidden');
        launchConfetti();
    } else {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-rotate-right"></i> ${t('submit_btn_retry')}`;
        appendAIMessage(t('error_send_msg'), 'bot error');
    }
}

// ================= Site-wide Smart AI Assistant (FAQ + product search) =================
// This runs entirely client-side (keyword/intent matching + a live search over
// products.json) - it does not call any external AI API, so it works instantly
// with no extra setup or API keys. It can be swapped later for a real LLM-backed
// assistant if a backend proxy is added to keep an API key private.

let faqGreeted = false;

function initSmartAssistant() {
    const fab = document.getElementById('faq-fab');
    const panel = document.getElementById('faq-panel');
    const closeBtn = document.getElementById('faq-close-btn');
    const input = document.getElementById('faq-input');
    const sendBtn = document.getElementById('faq-send-btn');

    if (!fab || !panel) return;

    fab.addEventListener('click', () => {
        const isOpen = panel.classList.toggle('open');
        fab.classList.toggle('open', isOpen);
        const icon = fab.querySelector('i');
        if (icon) {
            icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-sparkles';
        }
        if (isOpen) {
            if (!faqGreeted) {
                faqGreeted = true;
                faqAppend(t('faq_greeting'), 'bot');
                faqRenderQuickReplies();
            }
            setTimeout(() => input && input.focus(), 200);
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            panel.classList.remove('open');
            fab.classList.remove('open');
        });
    }

    function send() {
        const text = input.value.trim();
        if (!text) return;
        faqAppend(text, 'user');
        input.value = '';
        faqTypingThenReply(text);
    }

    if (sendBtn) sendBtn.addEventListener('click', send);
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') send();
        });
        input.addEventListener('focus', () => {
            setTimeout(() => input.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
        });
    }
}

const FAQ_QUICK_REPLIES = [
    { labelKey: 'faq_quick_hours', replyKey: 'faq_ans_hours' },
    { labelKey: 'faq_quick_delivery', replyKey: 'faq_ans_delivery' },
    { labelKey: 'faq_quick_payment', replyKey: 'faq_ans_payment' },
    { labelKey: 'faq_quick_order', replyKey: 'faq_ans_how_to_order' }
];

function faqRenderQuickReplies() {
    const box = document.getElementById('faq-messages');
    if (!box) return;
    const wrap = document.createElement('div');
    wrap.className = 'chat-choice-row';
    FAQ_QUICK_REPLIES.forEach(qr => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chat-choice-btn';
        btn.innerText = t(qr.labelKey);
        btn.addEventListener('click', () => {
            wrap.remove();
            faqAppend(t(qr.labelKey), 'user');
            const typing = document.createElement('div');
            typing.className = 'chat-bubble bot typing-bubble';
            typing.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
            box.appendChild(typing);
            box.scrollTop = box.scrollHeight;
            setTimeout(() => {
                typing.remove();
                faqAppend(t(qr.replyKey), 'bot');
            }, 500 + Math.random() * 350);
        });
        wrap.appendChild(btn);
    });
    box.appendChild(wrap);
    box.scrollTop = box.scrollHeight;
}

function faqAppend(text, sender) {
    const box = document.getElementById('faq-messages');
    if (!box) return;
    const div = document.createElement('div');
    div.className = `chat-bubble ${sender}`;
    div.innerText = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

const FAQ_HISTORY = [];

// Живой ИИ-консультант на сервере магазина (бесплатный Google Gemini).
// Если сервер недоступен или лимит исчерпан - используется обычный умный ответ по ключевым словам.
async function askAI(text) {
    if (!MM_API) return null;
    try {
        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), 22000);
        const res = await fetch(MM_API + '/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: text, history: FAQ_HISTORY.slice(-6), lang: currentLang }),
            signal: ctl.signal
        });
        clearTimeout(timer);
        if (!res.ok) return null;
        const data = await res.json();
        return data && data.ok ? data : null;
    } catch (e) {
        return null;
    }
}

function faqProductCards(list) {
    const box = document.getElementById('faq-messages');
    if (!box || !list || !list.length) return;
    list.forEach(p => {
        const row = document.createElement('div');
        row.className = 'chat-bubble bot';
        row.style.cssText = 'display:flex;align-items:center;gap:10px;justify-content:space-between';
        const label = document.createElement('span');
        label.textContent = getProductDisplayName(p.name) + ' — ' + Number(p.price).toFixed(2) + ' ₾';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chat-choice-btn';
        btn.textContent = '+ 🛒';
        btn.addEventListener('click', () => {
            addToCart(p.name, Number(p.price), 1);
            btn.textContent = '✓';
            btn.disabled = true;
        });
        row.appendChild(label);
        row.appendChild(btn);
        box.appendChild(row);
    });
    box.scrollTop = box.scrollHeight;
}

function faqTypingThenReply(userText) {
    const box = document.getElementById('faq-messages');
    if (!box) return;
    const typing = document.createElement('div');
    typing.className = 'chat-bubble bot typing-bubble';
    typing.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    box.appendChild(typing);
    box.scrollTop = box.scrollHeight;

    const fallback = () => {
        typing.remove();
        faqAppend(getSmartReply(userText), 'bot');
    };

    if (!MM_API) {
        setTimeout(fallback, 550 + Math.random() * 450);
        return;
    }
    askAI(userText).then(res => {
        if (!res) { fallback(); return; }
        typing.remove();
        faqAppend(res.reply, 'bot');
        faqProductCards(res.products);
        FAQ_HISTORY.push({ role: 'user', text: userText }, { role: 'bot', text: res.reply });
        if (FAQ_HISTORY.length > 12) FAQ_HISTORY.splice(0, FAQ_HISTORY.length - 12);
    });
}

// Keyword lists cover all 4 site languages at once, so the assistant recognizes
// the question regardless of which language the visitor is typing in.
// Order matters: more specific intents are checked before broader ones.
const FAQ_INTENTS = [
    { keys: ['გამარჯობ', 'სალამ', 'hello', 'hi ', 'hey', 'привет', 'здравств', 'բարև', 'ողջույն'], replyKey: 'faq_ans_greeting' },
    { keys: ['მადლობ', 'გმადლობთ', 'thank', 'спасибо', 'благодар', 'շնորհակալ'], replyKey: 'faq_ans_thanks' },
    { keys: ['რა გაქვთ', 'რა პროდუქტ', 'ასორტიმენტ', 'კატალოგ', 'what do you have', 'what do you sell', 'catalog', 'что у вас', 'ассортимент', 'ինչ ունեք', 'կատալոգ'], replyKey: 'faq_ans_catalog' },
    { keys: ['250', 'უფასო', 'free', 'бесплат', 'անվճար'], replyKey: 'faq_ans_free_delivery' },
    { keys: ['სოფ', 'ვილიჯ', 'village', 'дерев', 'сел', 'գյուղ', 'համայնք'], replyKey: 'faq_ans_villages' },
    { keys: ['საათ', 'ღიაა', 'მუშაობ', 'hour', 'work', 'open', 'час', 'работа', 'ժամ', 'աշխատ', 'բաց'], replyKey: 'faq_ans_hours' },
    { keys: ['მიწოდებ', 'მიტან', 'куриер', 'достав', 'delivery', 'shipping', 'առաք'], replyKey: 'faq_ans_delivery' },
    { keys: ['გადახდ', 'ნაღდ', 'оплат', 'payment', 'pay', 'cash', 'վճար'], replyKey: 'faq_ans_payment' },
    { keys: ['ტელეფონ', 'დარეკ', 'მისამართ', 'contact', 'phone', 'address', 'телефон', 'адрес', 'контакт', 'հեռախոս', 'հասցե'], replyKey: 'faq_ans_contact' },
    { keys: ['ვინ ხარ', 'შენ რა ხარ', 'who are you', 'what are you', 'кто ты', 'что ты', 'ով ես', 'ինչ ես'], replyKey: 'faq_ans_who' },
    { keys: ['გაუქმებ', 'შეცვლ', 'cancel', 'change order', 'отмен', 'измен', 'չեղարկ', 'փոփոխ'], replyKey: 'faq_ans_cancel' },
    { keys: ['როგორ', 'შეკვეთ', 'order', 'how to', 'заказ', 'как', 'ինչպես', 'պատվեր'], replyKey: 'faq_ans_how_to_order' }
];

function getSmartReply(userText) {
    const q = userText.toLowerCase();

    const cartKeys = ['კალათ', 'корзин', 'cart', 'զամբյուղ'];
    if (cartKeys.some(k => q.includes(k))) {
        return buildCartStatusReply();
    }

    for (const intent of FAQ_INTENTS) {
        if (intent.keys.some(k => q.includes(k))) {
            return t(intent.replyKey);
        }
    }

    // Fallback: live product search over the catalog already loaded on the page.
    if (allProducts && allProducts.length) {
        const words = q.split(/[\s,.!?;:()]+/).filter(w => w.length >= 3);
        if (words.length) {
            const matches = allProducts
                .filter(p => {
                    const pname = p.name.toLowerCase();
                    return words.some(w => pname.includes(w));
                })
                .slice(0, 5);
            if (matches.length) {
                const list = matches.map(m => `\u2022 ${getProductDisplayName(m.name)} \u2014 ${Number(m.price).toFixed(2)} \u20be`).join('\n');
                return `${t('faq_found_products')}\n${list}`;
            }
        }
    }

    return t('faq_fallback');
}

function buildCartStatusReply() {
    if (!cart.length) return t('faq_cart_empty');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const list = cart.map(i => `\u2022 ${getProductDisplayName(i.name)} \u2014 ${i.qty} \u00d7 ${i.price.toFixed(2)} \u20be`).join('\n');
    return `${t('faq_cart_intro')}\n${list}\n\n${t('faq_cart_total')}: ${subtotal.toFixed(2)} \u20be`;
}

// ================= Confetti celebration =================
// Pure DOM/CSS, no external library - a short burst of falling pieces used
// to celebrate a successfully submitted order.
function launchConfetti() {
    const colors = ['#22d3ee', '#34d399', '#6366f1', '#e2e8f0', '#7c3aed'];
    const container = document.createElement('div');
    container.className = 'confetti-container';
    const pieceCount = 60;
    for (let i = 0; i < pieceCount; i++) {
        const piece = document.createElement('span');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (2.2 + Math.random() * 1.6) + 's';
        piece.style.animationDelay = (Math.random() * 0.4) + 's';
        piece.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
        piece.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
        if (Math.random() > 0.5) piece.style.borderRadius = '50%';
        container.appendChild(piece);
    }
    document.body.appendChild(container);
    setTimeout(() => container.remove(), 4200);
}

// ================= Keyboard shortcuts =================
// Press "/" anywhere (outside a text field) to jump straight to the search box.
function initSearchShortcut() {
    document.addEventListener('keydown', (e) => {
        if (e.key !== '/') return;
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        const searchInput = document.getElementById('search-input');
        if (!searchInput) return;
        e.preventDefault();
        searchInput.focus();
    });
}

// ================= Dark Mode =================
// Persists the visitor's choice in localStorage under 'mm_theme'. If they've
// never chosen, defaults to their OS/browser preference (prefers-color-scheme).
function initThemeToggle() {
    const btn = document.getElementById('theme-toggle-btn');
    const root = document.documentElement;

    function applyTheme(theme) {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.setAttribute('data-theme', 'light');
        }
        if (btn) {
            const icon = btn.querySelector('i');
            if (icon) icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
    }

    let saved = null;
    try {
        saved = localStorage.getItem('mm_theme');
    } catch (e) {
        // localStorage unavailable (private browsing etc.) - fall through to system preference
    }

    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = saved || 'dark'; // IT-style look is dark-first
    applyTheme(initialTheme);

    if (btn) {
        btn.addEventListener('click', () => {
            const isDark = root.getAttribute('data-theme') === 'dark';
            const next = isDark ? 'light' : 'dark';
            applyTheme(next);
            try {
                localStorage.setItem('mm_theme', next);
            } catch (e) {
                // ignore - theme just won't persist across visits
            }
        });
    }
}


// ================= Matrix code rain (hero background) =================
// Lightweight canvas effect: falling hex/code glyphs in neon green/cyan.
// Pauses when the hero is off-screen or the tab is hidden, and renders a
// static frame only when the visitor prefers reduced motion.
function initMatrixRain() {
    const hero = document.querySelector('.hero-section');
    if (!hero) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-matrix';
    canvas.setAttribute('aria-hidden', 'true');
    hero.insertBefore(canvas, hero.firstChild);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const glyphs = '01{}[]<>/;=+*#$%&ABCDEF23456789'.split('');
    const fontSize = 15;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, cols = 0, drops = [];
    let running = false, heroVisible = true, last = 0;

    function resize() {
        const rect = hero.getBoundingClientRect();
        w = canvas.width = Math.max(1, Math.floor(rect.width));
        h = canvas.height = Math.max(1, Math.floor(rect.height));
        cols = Math.ceil(w / fontSize);
        drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -40));
    }

    function step() {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'source-over';
        ctx.font = fontSize + 'px "JetBrains Mono", monospace';
        for (let i = 0; i < cols; i++) {
            const y = drops[i] * fontSize;
            if (y > 0) {
                const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
                ctx.fillStyle = Math.random() > 0.96 ? '#e6fffb' : (i % 5 === 0 ? '#22d3ee' : '#34d399');
                ctx.fillText(ch, i * fontSize, y);
            }
            if (y > h && Math.random() > 0.975) drops[i] = Math.floor(Math.random() * -20);
            drops[i]++;
        }
    }

    function loop(ts) {
        if (!running) return;
        if (ts - last > 55) { last = ts; step(); }
        requestAnimationFrame(loop);
    }

    function sync() {
        const shouldRun = heroVisible && !document.hidden && !reduceMotion;
        if (shouldRun && !running) { running = true; requestAnimationFrame(loop); }
        else if (!shouldRun) { running = false; }
    }

    resize();
    if (reduceMotion) { for (let i = 0; i < 70; i++) step(); }

    if (typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(() => { resize(); }).observe(hero);
    } else {
        window.addEventListener('resize', resize);
    }
    if (typeof IntersectionObserver !== 'undefined') {
        new IntersectionObserver((entries) => {
            heroVisible = entries[0].isIntersecting;
            sync();
        }).observe(hero);
    }
    document.addEventListener('visibilitychange', sync);
    sync();
}
