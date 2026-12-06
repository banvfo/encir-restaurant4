/* ==========================================================
   ENCIR RESTAURANT — EDITABLE CONFIGURATION
   Edit this file only; no other code needs to change.
   ========================================================== */
window.ENCIR = {
  phone: "+994556595099",            // used for click-to-call
  phoneLabel: "+994 55 659 50 99",
  whatsapp: "994556595099",          // https://wa.me/994556595099
  hours: "09:00–02:00",              // listed on Tripadvisor, daily

  /* MENU SWITCH — the dishes/prices below come from encir.az, which lists a
     different Boulevard location and phone number. Keep false until the owner
     confirms the menu belongs to THIS restaurant. false = dishes shown with a
     "pending confirmation" notice and NO prices. true = prices (AZN) shown. */
  menuConfirmed: false,

  /* PHOTO SWITCH — the photos in /images are illustrative. Set to true only
     if the owner confirms they are real photographs of Encir Restaurant. */
  photosConfirmed: false,

  /* SOCIAL LINKS — no verified accounts exist yet. Paste full URLs here;
     a button appears only for fields that are not empty. */
  social: { instagram: "", tiktok: "", facebook: "", youtube: "" },

  /* GALLERY — f = file name in images/ (thumbnail in images/t/), w/h = thumbnail size.
     cat: interior | outdoor | food | dessert | drink */
  photos: [
    { f: "interior-hall", w: 714, h: 760, cat: "interior" },
    { f: "khinkali", w: 760, h: 506, cat: "food" },
    { f: "terrace-evening", w: 760, h: 507, cat: "outdoor" },
    { f: "fig-cheesecake", w: 760, h: 760, cat: "dessert" },
    { f: "interior-candlelit", w: 760, h: 507, cat: "interior" },
    { f: "table-spread", w: 760, h: 539, cat: "food" },
    { f: "turkish-coffee-2", w: 760, h: 506, cat: "drink" },
    { f: "terrace-pool", w: 760, h: 760, cat: "outdoor" },
    { f: "khachapuri", w: 400, h: 400, cat: "food" },
    { f: "interior-bright", w: 760, h: 501, cat: "interior" },
    { f: "chocolate-cake", w: 720, h: 720, cat: "dessert" },
    { f: "turkish-tea", w: 637, h: 400, cat: "drink" },
    { f: "kharcho-soup", w: 735, h: 490, cat: "food" },
    { f: "lemonade-2", w: 760, h: 760, cat: "drink" },
    { f: "burger", w: 640, h: 640, cat: "food" },
    { f: "matcha-latte", w: 760, h: 760, cat: "drink" },
    { f: "turkish-coffee-1", w: 760, h: 481, cat: "drink" },
    { f: "lemonade-1", w: 760, h: 507, cat: "drink" },
    { f: "matcha-cafe", w: 760, h: 428, cat: "drink" }
  ],

  /* MENU — [subcategory, name EN, name RU, name AZ, price AZN, photo (optional)]
     No descriptions or ingredients are listed because none were provided.
     Add them later as a 7th value per dish if the source confirms them. */
  menu: [
    ["starters", "Pkhali selection", "Ассорти пхали", "Pxali assortisi", 12],
    ["starters", "Caesar salad", "Салат «Цезарь»", "Sezar salatı", 13],
    ["starters", "Seasonal salad", "Сезонный салат", "Mövsümi salat", 9],
    ["soups", "Kharcho", "Харчо", "Xarço", 12, "kharcho-soup"],
    ["soups", "Khash", "Хаш", "Xaş", 14],
    ["khinkali", "Adjarian khachapuri", "Хачапури по-аджарски", "Acara xaçapurisi", 15, "khachapuri"],
    ["khinkali", "Megrelian khachapuri", "Хачапури по-мегрельски", "Meqrel xaçapurisi", 14],
    ["khinkali", "Khinkali (5 pieces)", "Хинкали (5 шт.)", "Xinkali (5 ədəd)", 13, "khinkali"],
    ["mains", "Ojakhuri", "Оджахури", "Ojaxuri", 19],
    ["mains", "Chashushuli", "Чашушули", "Çaşuşuli", 18],
    ["mains", "Shkmeruli", "Шкмерули", "Şkmeruli", 16],
    ["mains", "Grilled salmon", "Лосось на гриле", "Qrilldə qızılbalıq", 24],
    ["mains", "Sturgeon", "Осётр", "Nərə balığı", 28],
    ["mains", "Ribeye steak", "Стейк рибай", "Ribay steyk", 32],
    ["grill", "Mtsvadi", "Мцвади", "Mtsvadi", 18],
    ["grill", "Lula kebab", "Люля-кебаб", "Lülə kabab", 15],
    ["grill", "Grilled chicken", "Курица на гриле", "Qrilldə toyuq", 14],
    ["burgers", "Əncir Burger", "Бургер «Əncir»", "Əncir Burger", 14, "burger"],
    ["burgers", "Cheeseburger", "Чизбургер", "Çizburger", 12],
    ["wraps", "Chicken wrap", "Ролл с курицей", "Toyuqlu vrap", 10],
    ["sides", "French fries", "Картофель фри", "Fri kartof", 6],
    ["desserts", "Fig cheesecake", "Чизкейк с инжиром", "İncirli çizkeyk", 12, "fig-cheesecake"],
    ["desserts", "Medovik", "Медовик", "Medovik", 9],
    ["desserts", "Chocolate cake", "Шоколадный торт", "Şokoladlı tort", 9, "chocolate-cake"],
    ["desserts", "Homemade desserts", "Домашние десерты", "Ev desertləri", 8],
    ["tea", "Samovar tea for two", "Чай из самовара на двоих", "İki nəfərlik samovar çayı", 14, "turkish-tea"],
    ["tea", "Tea with dried fruit", "Чай с сухофруктами", "Quru meyvəli çay", 18],
    ["tea", "Turkish coffee", "Турецкий кофе", "Türk qəhvəsi", 6, "turkish-coffee-2"],
    ["cold", "Matcha latte", "Матча-латте", "Matça latte", 8, "matcha-latte"],
    ["cold", "Homemade lemonade", "Домашний лимонад", "Ev limonadı", 7, "lemonade-2"]
  ]
};
