(() => {
"use strict";
const C = window.ENCIR, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rm = matchMedia("(prefers-reduced-motion:reduce)").matches, fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- translations ---------- */
const T = {
en: { skip:"Skip to content", n1:"Home", n2:"About", n3:"Menu", n4:"Gallery", n5:"Reserve", n6:"Contact", mn0:"Menu", tl:"Light / dark theme", tp:"Back to top",
 title:"Encir Restaurant — Baku", h0:"BAKU · AZERBAIJAN", h1:"Italian, Azerbaijani, Georgian and Turkish cuisine, gathered at one table.", b1:"Explore Menu", b2:"Contact Us", b3:"Learn More",
 e1:"WELCOME", t1:"One restaurant, many kitchens", p1:"Encir is a multi-cuisine restaurant in Baku. Choose from Italian dishes and pizza, or classics from Azerbaijani, Georgian and Turkish tables.",
 gen:"Illustrative photo", real:"Encir", e2:"FROM THE MENU", t2:"A taste of Encir", e3:"MENU", t3:"Our menu",
 mn:"Preview menu: these dishes are preliminary and still awaiting confirmation from the restaurant. Prices will be shown once confirmed. Please call us for current dishes and prices.",
 ms:"Search dishes", all:"All", geo:"Georgian cuisine", fast:"Fast food", des:"Desserts", tea:"Tea & coffee", cold:"Cold drinks",
 starters:"Starters & salads", soups:"Soups", khinkali:"Khinkali & khachapuri", mains:"Main courses", grill:"From the grill", burgers:"Burgers", wraps:"Sandwiches & wraps", sides:"Sides", desserts:"Desserts",
 ask:"Ask for price", azn:"AZN", cnt:"dishes", nores:"No dishes found. Try another search or category.",
 e4:"ABOUT", t4:"A table for every taste", p2:"Pizza and Italian dishes beside kebabs, khinkali and pakhlava.", p3:"Encir brings several cuisines together in Baku, so a group with different cravings can still sit down together.",
 e5:"GALLERY", t5:"A taste of the atmosphere", gn:"The photographs on this website are illustrative images. They are not confirmed to be photographs of Encir Restaurant.", gall:"All", interior:"Interior", outdoor:"Outdoor seating", food:"Food", dessert:"Desserts", drink:"Drinks", lc:"Close", lpv:"Previous photo", lnx:"Next photo",
 e8:"FOLLOW", t8:"Follow Encir", e7:"RESERVE", t7:"Request a table", rn:"This form prepares a message to the restaurant on WhatsApp. It is a contact request only, not a confirmed reservation. The restaurant must reply to confirm.",
 fn:"Name", fp:"Phone", fd:"Date", ft:"Time", fg:"Guests", fm:"Note (optional)", fs:"Send request via WhatsApp",
 er_name:"Please enter your name.", er_phone:"Please enter a valid phone number.", er_date:"Please choose today or a future date.", er_time:"Choose a time between 09:00 and 02:00.", er_past:"This time has already passed.", er_guests:"Guests: 1 to 30.", er_form:"Please correct the highlighted fields.",
 ok:"Your request is ready. WhatsApp should open; press Send there. This is not a confirmed reservation until the restaurant replies.", okl:"Open WhatsApp again",
 wm:"Hello Encir! I would like to request a table.\nName: {name}\nPhone: {phone}\nDate: {date}\nTime: {time}\nGuests: {guests}\nNote: {note}",
 e6:"CONTACT", t6:"Contact & location", ph:"Phone", hr:"Opening hours (listed on Tripadvisor)", dly:"daily", call:"Call now", loc:"Location", lp:"Encir Restaurant is in Baku, Azerbaijan. Please call or message us for the exact address and directions.",
 ft1:"Multi-cuisine restaurant in Baku.", demo:"Website demo" },
ru: { skip:"Перейти к содержимому", n1:"Главная", n2:"О нас", n3:"Меню", n4:"Галерея", n5:"Бронь", n6:"Контакты", mn0:"Меню", tl:"Светлая / тёмная тема", tp:"Наверх",
 title:"Ресторан Encir — Баку", h0:"БАКУ · АЗЕРБАЙДЖАН", h1:"Итальянская, азербайджанская, грузинская и турецкая кухня за одним столом.", b1:"Смотреть меню", b2:"Связаться", b3:"Подробнее",
 e1:"ДОБРО ПОЖАЛОВАТЬ", t1:"Один ресторан, много кухонь", p1:"Encir — ресторан разных кухонь в Баку. Выбирайте итальянские блюда и пиццу или классику азербайджанской, грузинской и турецкой кухни.",
 gen:"Иллюстративное фото", real:"Encir", e2:"ИЗ МЕНЮ", t2:"Вкус Encir", e3:"МЕНЮ", t3:"Наше меню",
 mn:"Предварительное меню: блюда ещё не подтверждены рестораном. Цены появятся после подтверждения. Актуальные блюда и цены уточняйте по телефону.",
 ms:"Поиск блюд", all:"Все", geo:"Грузинская кухня", fast:"Фастфуд", des:"Десерты", tea:"Чай и кофе", cold:"Холодные напитки",
 starters:"Закуски и салаты", soups:"Супы", khinkali:"Хинкали и хачапури", mains:"Основные блюда", grill:"С гриля", burgers:"Бургеры", wraps:"Сэндвичи и роллы", sides:"Гарниры", desserts:"Десерты",
 ask:"Цену уточняйте", azn:"AZN", cnt:"блюд", nores:"Ничего не найдено. Попробуйте другой запрос или категорию.",
 e4:"О НАС", t4:"Стол на любой вкус", p2:"Пицца и итальянские блюда рядом с кебабом, хинкали и пахлавой.", p3:"Encir объединяет несколько кухонь в Баку, чтобы компания с разными вкусами могла сесть за один стол.",
 e5:"ГАЛЕРЕЯ", t5:"Атмосфера и вкус", gn:"Фотографии на сайте иллюстративные. Не подтверждено, что это фотографии ресторана Encir.", gall:"Все", interior:"Интерьер", outdoor:"Летняя терраса", food:"Блюда", dessert:"Десерты", drink:"Напитки", lc:"Закрыть", lpv:"Предыдущее фото", lnx:"Следующее фото",
 e8:"МЫ В СЕТИ", t8:"Подписывайтесь на Encir", e7:"БРОНЬ", t7:"Запрос на стол", rn:"Форма готовит сообщение ресторану в WhatsApp. Это только запрос, а не подтверждённая бронь. Бронь действует после ответа ресторана.",
 fn:"Имя", fp:"Телефон", fd:"Дата", ft:"Время", fg:"Гостей", fm:"Комментарий (необязательно)", fs:"Отправить запрос в WhatsApp",
 er_name:"Введите имя.", er_phone:"Введите корректный номер телефона.", er_date:"Выберите сегодняшнюю или будущую дату.", er_time:"Выберите время с 09:00 до 02:00.", er_past:"Это время уже прошло.", er_guests:"Гостей: от 1 до 30.", er_form:"Исправьте выделенные поля.",
 ok:"Запрос готов. Должен открыться WhatsApp — нажмите там «Отправить». Это не подтверждённая бронь, пока ресторан не ответит.", okl:"Открыть WhatsApp снова",
 wm:"Здравствуйте! Хочу запросить стол.\nИмя: {name}\nТелефон: {phone}\nДата: {date}\nВремя: {time}\nГостей: {guests}\nКомментарий: {note}",
 e6:"КОНТАКТЫ", t6:"Контакты и адрес", ph:"Телефон", hr:"Часы работы (по данным Tripadvisor)", dly:"ежедневно", call:"Позвонить", loc:"Расположение", lp:"Ресторан Encir находится в Баку, Азербайджан. Точный адрес и маршрут уточняйте по телефону или в сообщении.",
 ft1:"Ресторан разных кухонь в Баку.", demo:"Демо-версия сайта" },
az: { skip:"Məzmuna keç", n1:"Ana səhifə", n2:"Haqqımızda", n3:"Menyu", n4:"Qalereya", n5:"Rezerv", n6:"Əlaqə", mn0:"Menyu", tl:"İşıqlı / tünd tema", tp:"Yuxarı",
 title:"Encir Restoranı — Bakı", h0:"BAKI · AZƏRBAYCAN", h1:"İtalyan, Azərbaycan, Gürcü və Türk mətbəxi bir süfrədə.", b1:"Menyuya bax", b2:"Bizimlə əlaqə", b3:"Daha çox",
 e1:"XOŞ GƏLDİNİZ", t1:"Bir restoran, bir neçə mətbəx", p1:"Encir Bakıda çoxmətbəxli restorandır. İtalyan yeməkləri və pizza ilə yanaşı, Azərbaycan, Gürcü və Türk mətbəxinin klassiklərini seçin.",
 gen:"Illüstrativ foto", real:"Encir", e2:"MENYUDAN", t2:"Encirin dadı", e3:"MENYU", t3:"Menyumuz",
 mn:"İlkin menyu: bu yeməklər hələ restoran tərəfindən təsdiqlənməyib. Qiymətlər təsdiqdən sonra göstəriləcək. Aktual yemək və qiymətlər üçün zəng edin.",
 ms:"Yemək axtar", all:"Hamısı", geo:"Gürcü mətbəxi", fast:"Fast food", des:"Desertlər", tea:"Çay və qəhvə", cold:"Soyuq içkilər",
 starters:"Qəlyanaltı və salatlar", soups:"Şorbalar", khinkali:"Xinkali və xaçapuri", mains:"Əsas yeməklər", grill:"Manqaldan", burgers:"Burgerlər", wraps:"Sendviç və vraplar", sides:"Qarnirlər", desserts:"Desertlər",
 ask:"Qiyməti soruşun", azn:"AZN", cnt:"yemək", nores:"Heç nə tapılmadı. Başqa axtarış və ya kateqoriya yoxlayın.",
 e4:"HAQQIMIZDA", t4:"Hər zövqə uyğun süfrə", p2:"Pizza və İtalyan yeməkləri kabab, xinkali və paxlavanın yanında.", p3:"Encir Bakıda bir neçə mətbəxi birləşdirir, beləliklə müxtəlif zövqlü qrup bir yerdə otura bilər.",
 e5:"QALEREYA", t5:"Atmosferdən bir dadım", gn:"Saytdakı fotolar illüstrativdir. Onların Encir Restoranının real şəkilləri olduğu təsdiqlənməyib.", gall:"Hamısı", interior:"İnteryer", outdoor:"Açıq hava", food:"Yeməklər", dessert:"Desertlər", drink:"İçkilər", lc:"Bağla", lpv:"Əvvəlki foto", lnx:"Növbəti foto",
 e8:"İZLƏYİN", t8:"Encirı izləyin", e7:"REZERV", t7:"Masa sorğusu", rn:"Bu forma restorana WhatsApp mesajı hazırlayır. Bu yalnız əlaqə sorğusudur, təsdiqlənmiş rezerv deyil. Restoran cavab verənə qədər rezerv təsdiqlənmir.",
 fn:"Ad", fp:"Telefon", fd:"Tarix", ft:"Vaxt", fg:"Qonaq sayı", fm:"Qeyd (məcburi deyil)", fs:"WhatsApp ilə sorğu göndər",
 er_name:"Adınızı daxil edin.", er_phone:"Düzgün telefon nömrəsi daxil edin.", er_date:"Bu gün və ya gələcək tarix seçin.", er_time:"09:00 – 02:00 arası vaxt seçin.", er_past:"Bu vaxt artıq keçib.", er_guests:"Qonaq sayı: 1–30.", er_form:"Qeyd olunan sahələri düzəldin.",
 ok:"Sorğunuz hazırdır. WhatsApp açılmalıdır, orada «Göndər» düyməsini basın. Restoran cavab verənə qədər bu təsdiqlənmiş rezerv deyil.", okl:"WhatsApp-ı yenidən aç",
 wm:"Salam! Masa sorğusu göndərmək istəyirəm.\nAd: {name}\nTelefon: {phone}\nTarix: {date}\nVaxt: {time}\nQonaq sayı: {guests}\nQeyd: {note}",
 e6:"ƏLAQƏ", t6:"Əlaqə və məkan", ph:"Telefon", hr:"İş saatları (Tripadvisor-da göstərilib)", dly:"hər gün", call:"Zəng et", loc:"Məkan", lp:"Encir Restoranı Bakıda, Azərbaycandadır. Dəqiq ünvan və yol üçün zəng edin və ya yazın.",
 ft1:"Bakıda çoxmətbəxli restoran.", demo:"Veb sayt demosu" } };

const SUB = { starters:"geo", soups:"geo", khinkali:"geo", mains:"geo", grill:"geo", burgers:"fast", wraps:"fast", sides:"fast", desserts:"des", tea:"tea", cold:"cold" };
const MENU = C.menu.map(([s, en, ru, az, p, img]) => ({ s, c: SUB[s], n: { en, ru, az }, p, img }));
const CATS = ["geo", "fast", "des", "tea", "cold"], HL = { geo: "khinkali", fast: "burger", des: "fig-cheesecake", tea: "turkish-tea", cold: "lemonade-2" };
let lang = "en", cat = "all", q = "", gf = "all", vis = [], gi = 0;
try { const s = localStorage.getItem("l"); if (T[s]) lang = s; } catch (e) {}
const t = k => T[lang][k] ?? T.en[k] ?? k;
const tag = () => C.photosConfirmed ? t("real") : t("gen");
const ORN = '<svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M30 55C30 30 15 25 8 8c15 2 22 12 22 30M30 55c0-25 15-30 22-47-15 2-22 12-22 30"/></svg>';

/* ---------- renderers ---------- */
function hl() {
  $("#hl").innerHTML = CATS.map(c => `<a class="ph ic in" href="#menu" data-go="${c}"><img loading="lazy" alt="" src="images/t/${HL[c]}.jpg"><h3>${esc(t(c))}</h3>${C.photosConfirmed ? "" : `<span class="tag">${esc(tag())}</span>`}</a>`).join("");
}
function menu() {
  $("#tabs").innerHTML = ["all", ...CATS].map(c => `<button type="button" class="${c === cat ? "on" : ""}" data-c="${c}" aria-pressed="${c === cat}">${esc(t(c))}</button>`).join("");
  const k = q.trim().toLowerCase();
  const list = MENU.filter(m => (cat === "all" || m.c === cat) && (!k || (m.n.en + " " + m.n.ru + " " + m.n.az + " " + t(m.s)).toLowerCase().includes(k)));
  $("#mc").textContent = `${list.length} ${t("cnt")}`;
  $("#mg").innerHTML = list.length ? list.map((m, i) => {
    const media = m.img ? `<div class="ph"><img loading="lazy" alt="${esc(m.n[lang])} (${esc(tag())})" src="images/t/${m.img}.jpg">${C.photosConfirmed ? "" : `<span class="tag">${esc(tag())}</span>`}</div>` : `<div class="orn">${ORN}</div>`;
    const price = C.menuConfirmed ? `<span class="pr">${m.p} ${t("azn")}</span>` : `<span class="pr ask">${esc(t("ask"))}</span>`;
    return `<article class="mc" style="animation-delay:${Math.min(i, 12) * 60}ms">${media}<div class="t"><div class="sub">${esc(t(m.s))}</div><div class="row2"><h3>${esc(m.n[lang])}</h3>${price}</div></div></article>`;
  }).join("") : `<p class="nores">${esc(t("nores"))}</p>`;
  $("#mnote").hidden = C.menuConfirmed;
}
function gal() {
  const fs = ["all", "interior", "outdoor", "food", "dessert", "drink"];
  $("#fl").innerHTML = fs.map(f => `<button type="button" class="${f === gf ? "on" : ""}" data-f="${f}" aria-pressed="${f === gf}">${esc(f === "all" ? t("gall") : t(f))}</button>`).join("");
  vis = C.photos.filter(p => gf === "all" || p.cat === gf);
  $("#gal").innerHTML = vis.map((p, i) => `<button type="button" class="ph" data-n="${i}" style="animation-delay:${Math.min(i, 12) * 70}ms" aria-label="${esc(t(p.cat))} ${i + 1}/${vis.length}"><img loading="lazy" width="${p.w}" height="${p.h}" alt="${esc(t(p.cat))} (${esc(tag())})" src="images/t/${p.f}.jpg"></button>`).join("");
  $("#gnote").hidden = C.photosConfirmed;
}
const ICONS = { instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>', tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.1 4.2 5 4.4"/>', facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>', youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>' };
function social() {
  const on = Object.entries(C.social).filter(([, u]) => /^https:\/\//.test((u || "").trim()));
  const html = on.map(([n, u]) => `<a href="${esc(u.trim())}" target="_blank" rel="noopener noreferrer" aria-label="${n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg></a>`).join("");
  $("#soc").innerHTML = html; $("#fsoc").innerHTML = html; $("#social").hidden = !on.length; $("#fsoc").hidden = !on.length;
}
function setLang(l) {
  lang = l; document.documentElement.lang = l;
  $$("[data-i]").forEach(e => { const v = T[l][e.dataset.i]; if (v != null) e.textContent = v; });
  $$("[data-al]").forEach(e => e.setAttribute("aria-label", t(e.dataset.al)));
  $$("[data-pl]").forEach(e => { e.placeholder = t(e.dataset.pl); e.setAttribute("aria-label", t(e.dataset.pl)); });
  $$("[data-ia]").forEach(e => e.alt = `${t("interior")} (${tag()})`);
  document.title = t("title"); $$(".lang button").forEach(b => { const on = b.dataset.l === l; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  hl(); menu(); gal(); clearForm();
  try { localStorage.setItem("l", l); } catch (e) {}
}
$(".lang").addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (b) setLang(b.dataset.l); });
$("#tabs").addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (b) { cat = b.dataset.c; menu(); } });
$("#q").addEventListener("input", e => { q = e.target.value; menu(); });
$("#fl").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (b) { gf = b.dataset.f; gal(); } });
$("#hl").addEventListener("click", e => { const a = e.target.closest("[data-go]"); if (a) { cat = a.dataset.go; q = ""; $("#q").value = ""; menu(); } });
document.addEventListener("error", e => { const el = e.target; if (el.tagName === "IMG") { el.style.opacity = 0; el.closest(".ph")?.classList.add("broken"); } }, true);

/* ---------- lightbox ---------- */
const lb = $("#lb"), li = $("#li"); let lastFocus = null;
function show(i) { gi = (i + vis.length) % vis.length; const p = vis[gi]; li.style.opacity = 0;
  setTimeout(() => { li.src = `images/${p.f}.jpg`; li.alt = `${t(p.cat)} (${tag()})`; $("#lcap").textContent = `${t(p.cat)} · ${gi + 1}/${vis.length} · ${tag()}`; li.style.opacity = 1; }, rm ? 0 : 150); }
function openLb(i) { lastFocus = document.activeElement; lb.classList.add("open"); document.body.classList.add("lock"); show(i); $(".lb .x").focus(); }
function closeLb() { lb.classList.remove("open"); document.body.classList.remove("lock"); lastFocus?.focus(); }
$("#gal").addEventListener("click", e => { const b = e.target.closest("[data-n]"); if (b) openLb(+b.dataset.n); });
$(".lb .x").onclick = closeLb; $(".lb .p").onclick = () => show(gi - 1); $(".lb .n").onclick = () => show(gi + 1);
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => {
  if (lb.classList.contains("open")) {
    if (e.key === "Escape") closeLb(); else if (e.key === "ArrowLeft") show(gi - 1); else if (e.key === "ArrowRight") show(gi + 1);
    else if (e.key === "Tab") { const f = $$(".lb button"), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  } else if (e.key === "Escape") closeNav();
});
let sx = 0, sy = 0;
lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
lb.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(gi + (dx < 0 ? 1 : -1)); });

/* ---------- mobile nav ---------- */
const nav = $("#nav"), bg = $("#bg"), ov = $("#ov");
function closeNav() { nav.classList.remove("open"); ov.classList.remove("on"); bg.setAttribute("aria-expanded", "false"); document.body.classList.remove("lock"); }
bg.addEventListener("click", () => { const o = !nav.classList.contains("open"); nav.classList.toggle("open", o); ov.classList.toggle("on", o); bg.setAttribute("aria-expanded", o); document.body.classList.toggle("lock", o); });
nav.addEventListener("click", e => { if (e.target.closest("a")) closeNav(); }); ov.addEventListener("click", closeNav);
addEventListener("resize", () => { if (innerWidth > 860) closeNav(); });

/* ---------- theme ---------- */
const root = document.documentElement;
function setTheme(m, anim) { if (anim && !rm) { root.classList.add("tt"); setTimeout(() => root.classList.remove("tt"), 900); } root.dataset.theme = m; $("#tg").setAttribute("aria-pressed", m === "dark"); try { localStorage.setItem("th", m); } catch (e) {} }
function flip() { const m = root.dataset.theme === "dark" ? "light" : "dark";
  if (!document.startViewTransition || rm) { setTheme(m, 1); return; }
  const b = $("#tg").getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(() => setTheme(m));
  vt.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 850, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {}); }
$("#tg").addEventListener("click", flip); setTheme(root.dataset.theme || "light");

/* ---------- reservation form (contact request via WhatsApp) ---------- */
const rf = $("#rf"), fsEl = $("#fs"), pad = n => String(n).padStart(2, "0");
const fld = ["name", "phone", "date", "time", "guests"];
function clearForm() { fld.forEach(k => { $("#er-" + k).textContent = ""; $("#f-" + k).removeAttribute("aria-invalid"); }); fsEl.hidden = true; }
(function () { const d = new Date(), s = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; $("#f-date").min = s; const m = new Date(d); m.setFullYear(m.getFullYear() + 1); $("#f-date").max = `${m.getFullYear()}-${pad(m.getMonth() + 1)}-${pad(m.getDate())}`; })();
function check() {
  const v = Object.fromEntries(fld.map(k => [k, $("#f-" + k).value.trim()])), d = new Date(), today = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, err = {};
  if (v.name.length < 2) err.name = "er_name";
  if (!/^\+?[\d\s\-()]{7,20}$/.test(v.phone) || v.phone.replace(/\D/g, "").length < 7) err.phone = "er_phone";
  if (!v.date || v.date < today || v.date > $("#f-date").max) err.date = "er_date";
  if (!/^\d\d:\d\d$/.test(v.time) || (v.time > "02:00" && v.time < "09:00")) err.time = "er_time";
  else if (!err.date && v.date === today && v.time >= "09:00" && v.time < `${pad(d.getHours())}:${pad(d.getMinutes())}`) err.time = "er_past";
  if (!/^\d+$/.test(v.guests) || +v.guests < 1 || +v.guests > 30) err.guests = "er_guests";
  return { v, err };
}
rf.addEventListener("submit", e => {
  e.preventDefault(); clearForm(); const { v, err } = check(), bad = Object.keys(err);
  bad.forEach(k => { $("#er-" + k).textContent = t(err[k]); $("#f-" + k).setAttribute("aria-invalid", "true"); });
  if (bad.length) { fsEl.className = "fst bad"; fsEl.textContent = t("er_form"); fsEl.hidden = false; $("#f-" + bad[0]).focus(); return; }
  const msg = t("wm").replace("{name}", v.name).replace("{phone}", v.phone).replace("{date}", v.date).replace("{time}", v.time).replace("{guests}", v.guests).replace("{note}", $("#f-note").value.trim() || "—");
  const url = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener");
  fsEl.className = "fst"; fsEl.innerHTML = `${esc(t("ok"))} <a href="${url}" target="_blank" rel="noopener">${esc(t("okl"))}</a>`; fsEl.hidden = false;
});
fld.forEach(k => $("#f-" + k).addEventListener("input", () => { $("#er-" + k).textContent = ""; $("#f-" + k).removeAttribute("aria-invalid"); }));

/* ---------- motion: reveal, parallax, scroll, cursor ---------- */
const hi = $(".hero h1"); hi.classList.remove("rv"); const w0 = hi.firstChild;
w0.replaceWith(...[...w0.textContent].map((ch, i) => { const s = document.createElement("i"); s.textContent = ch; s.style.setProperty("--i", i); return s; }));
$$("nav li").forEach((l, i) => l.style.setProperty("--i", i));
$$("main h2").forEach(e => e.classList.add("rv", "rb")); $$("main .eyebrow").forEach(e => e.classList.add("rv", "rl"));
$$("main p:not(.mcount):not(.nores),.tabs,.filters,.rform,.sbox").forEach(e => e.classList.add("rv"));
$$(".stack .ph").forEach((e, i) => { e.classList.add("ic"); e.style.setProperty("--d", i * 350 + "ms"); }); $(".about .ph").classList.add("ic");
$$(".cgrid .card").forEach((e, i) => e.classList.add("rv", i ? "rr" : "rl"));
[[".stack .a", -.07], [".stack .b", .1], [".about .ph", -.06], [".float", .18]].forEach(([s, v]) => $(s).dataset.sp = v);
const pts = document.createElement("div"); pts.className = "pts";
for (let i = 0; i < 22; i++) { const s = document.createElement("span"); s.style.cssText = `left:${Math.random() * 100}%;width:${2 + Math.random() * 4}px;height:${2 + Math.random() * 4}px;animation-duration:${9 + Math.random() * 10}s;animation-delay:${-Math.random() * 14}s`; pts.appendChild(s); }
$(".hero").insertBefore(pts, $(".hero .hin"));
const leaf = st => `<svg class="dec" style="${st}" viewBox="0 0 60 60" fill="none" stroke="#c9a96a" stroke-width="1.4" aria-hidden="true"><path d="M30 55C30 30 15 25 8 8c15 2 22 12 22 30M30 55c0-25 15-30 22-47-15 2-22 12-22 30"/></svg>`;
[["#about", "right:4%;top:8%;width:120px"], ["#gallery", "left:2%;top:8%;width:90px"], ["#contact", "right:6%;bottom:8%;width:130px"], ["#menu", "left:2%;top:6%;width:80px"]].forEach(([s, st]) => $(s).insertAdjacentHTML("beforeend", leaf(st)));
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const x = e.target; x.classList.add("in"); io.unobserve(x); if (x.style.getPropertyValue("--d")) setTimeout(() => x.style.removeProperty("--d"), 2600); }), { threshold: .12 });
$$(".rv,.ic,.sep").forEach(e => io.observe(e));
const secs = $$("main section[id]"), links = $$("nav a"), so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("act", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach(s => so.observe(s));
const hin = $(".hero .hin"); let tk = 0;
function onScroll() { tk = 0; const y = scrollY;
  $("#hd").classList.toggle("s", y > 60); $("#top").classList.toggle("v", y > 700); $("#pg").style.width = (y / Math.max(1, document.body.scrollHeight - innerHeight) * 100) + "%";
  if (rm) return;
  if (y < innerHeight) { hin.style.opacity = Math.max(0, 1 - y / (innerHeight * .75)); hin.style.translate = `0 ${y * .18}px`; $("#hbg").style.transform = `translateY(${y * .25}px)`; }
  $$("[data-sp]").forEach(e => { const r = e.parentElement.getBoundingClientRect(); if (r.bottom < -150 || r.top > innerHeight + 150) return; e.style.translate = `0 ${(r.top + r.height / 2 - innerHeight / 2) * e.dataset.sp}px`; }); }
addEventListener("scroll", () => { if (!tk) { tk = 1; requestAnimationFrame(onScroll); } }, { passive: true });
$("#top").addEventListener("click", () => scrollTo({ top: 0 }));
$("#mg").addEventListener("mousemove", e => { if (rm) return; const m = e.target.closest(".mc"); if (!m) return; const r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; m.style.transform = `perspective(700px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-6px)`; });
$("#mg").addEventListener("mouseout", e => { const m = e.target.closest(".mc"); if (m) m.style.transform = ""; });
const c = $("#cur"), cd = $("#cd"); let mx = 0, my = 0, cx = 0, cy = 0;
addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; cd.style.left = mx + "px"; cd.style.top = my + "px"; });
if (fine) { (function L() { cx += (mx - cx) * .16; cy += (my - cy) * .16; c.style.left = cx + "px"; c.style.top = cy + "px"; requestAnimationFrame(L); })();
  document.addEventListener("mouseover", e => c.classList.toggle("h", !!e.target.closest("a,button,.ph,input,label"))); }
addEventListener("pointerdown", e => { if (rm) return; const r = document.createElement("span"); r.className = "rp"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px"; document.body.appendChild(r); setTimeout(() => r.remove(), 700); });
if (fine && !rm) document.addEventListener("mousemove", e => { const b = e.target.closest(".btn,.tg,.wa,#top"); $$(".mag").forEach(x => { if (x !== b) { x.style.translate = ""; x.classList.remove("mag"); } }); if (!b) return; b.classList.add("mag"); const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .35}px`; });

/* ---------- start ---------- */
social(); setLang(lang); onScroll();
const hide = () => $("#pre").classList.add("done");
addEventListener("load", () => setTimeout(hide, rm ? 0 : 900)); setTimeout(hide, 3500);
})();
