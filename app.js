const KEY = "offline-vygoda";

const zones = [
  { id: "grocery", title: "Продукты", cls: "zone-grocery", tint: "green", bg: "#d7f3e4", dist: "180 м", place: "Пятёрочка", geo: "У дома · самый вероятный сейчас", note: "Кэшбэк 5% до 22:00", store: "pyaterochka", here: true },
  { id: "food", title: "Еда / бар", cls: "zone-food", tint: "orange", bg: "#ffe6d2", dist: "420 м", place: "Додо Пицца", geo: "По пути, если едете домой", note: "7% в зале до 23:00", store: null },
  { id: "health", title: "Аптеки", cls: "zone-health", tint: "grey", bg: "#e5eef3", dist: "260 м", place: "36,6", geo: "Рядом с домом", note: "3% на весь чек", store: null },
  { id: "fun", title: "Развлечения", cls: "zone-fun", tint: "pink", bg: "#fde3ee", dist: "1,1 км", place: "Каро Фильм", geo: "Афиша на сегодня", note: "Сеанс 20:10 · кэшбэк 5%", store: null },
];

const stores = [
  { id: "pyaterochka", name: "Пятёрочка", letter: "П", bg: "#e30613", dist: "180 м", from: "от дома", zone: "grocery", addr: "Тверская, 12" },
  { id: "magnit", name: "Магнит", letter: "М", bg: "#e31e24", dist: "640 м", from: "от дома", zone: "grocery", addr: "Лесная, 5" },
  { id: "vkusvill", name: "ВкусВилл", letter: "В", bg: "#2e9e4f", dist: "900 м", from: "по пути", zone: "grocery", addr: "Большая Никитская, 19" },
  { id: "perekrestok", name: "Перекрёсток", letter: "Пе", bg: "#d0121a", dist: "1,2 км", from: "от работы", zone: "grocery", addr: "Пресненская наб., 2" },
];

const products = [
  { id: "milk", store: "pyaterochka", name: "Молоко 3,2%", price: "89 ₽", cb: "4 ₽", kind: "milk", tint: "#e7f6ee" },
  { id: "bread", store: "pyaterochka", name: "Хлеб бородинский", price: "54 ₽", cb: "3 ₽", kind: "bread", tint: "#fff3e4" },
  { id: "cheese", store: "pyaterochka", name: "Сыр гауда", price: "249 ₽", cb: "12 ₽", kind: "cheese", tint: "#fff8d8" },
  { id: "water", store: "pyaterochka", name: "Вода 1,5 л", price: "45 ₽", cb: "2 ₽", kind: "water", tint: "#e7f2fb" },
  { id: "apple", store: "pyaterochka", name: "Яблоки", price: "129 ₽", cb: "6 ₽", kind: "apple", tint: "#fdecea" },
  { id: "coffee", store: "pyaterochka", name: "Кофе зерновой", price: "499 ₽", cb: "25 ₽", kind: "coffee", tint: "#f6eee6" },
  { id: "eggs", store: "magnit", name: "Яйца С1", price: "115 ₽", cb: "6 ₽", kind: "eggs", tint: "#fff6e0" },
  { id: "chicken", store: "magnit", name: "Курица", price: "289 ₽", cb: "14 ₽", kind: "chicken", tint: "#fdeeee" },
  { id: "pasta", store: "magnit", name: "Макароны", price: "79 ₽", cb: "4 ₽", kind: "pasta", tint: "#fff8e8" },
  { id: "yogurt", store: "magnit", name: "Йогурт", price: "62 ₽", cb: "3 ₽", kind: "yogurt", tint: "#f3f7ff" },
  { id: "greens", store: "vkusvill", name: "Зелень", price: "99 ₽", cb: "5 ₽", kind: "leaf", tint: "#e5f6ea" },
  { id: "cottage", store: "vkusvill", name: "Творог 5%", price: "149 ₽", cb: "7 ₽", kind: "cheese", tint: "#f4f7ff" },
  { id: "kefir", store: "vkusvill", name: "Кефир", price: "79 ₽", cb: "4 ₽", kind: "milk", tint: "#eef8f2" },
  { id: "fish", store: "vkusvill", name: "Форель", price: "420 ₽", cb: "21 ₽", kind: "fish", tint: "#e7f3f8" },
  { id: "tea", store: "perekrestok", name: "Чай", price: "189 ₽", cb: "9 ₽", kind: "cup", tint: "#f8efe6" },
  { id: "choco", store: "perekrestok", name: "Шоколад", price: "129 ₽", cb: "6 ₽", kind: "choco", tint: "#f6ebe3" },
  { id: "juice", store: "perekrestok", name: "Сок", price: "159 ₽", cb: "8 ₽", kind: "water", tint: "#fff1e4" },
];

const places = [
  { id: "home-shop", name: "Пятёрочка", meta: "180 м от дома", sub: "товары с кэшбэком 5%", zone: "grocery", store: "pyaterochka", letter: "П", bg: "#e30613" },
  { id: "work-cafe", name: "Кофемания", meta: "120 м от работы", sub: "7% на кофе навынос", zone: "food", letter: "К", bg: "#6b3f2a" },
  { id: "route-karo", name: "Каро Фильм", meta: "1,1 км по пути", sub: "Сеанс сегодня 20:10 · 5%", zone: "fun", letter: "К", bg: "#1f2a44" },
  { id: "home-pharm", name: "Аптека 36,6", meta: "260 м от дома", sub: "3% на чек", zone: "health", letter: "36", bg: "#0e8f4b" },
];

const offers = [
  { id: "samokat", name: "Самокат", letter: "С", bg: "#ff335f", cb: "10%", kind: "Кэшбэк", cond: "на первый заказ", desc: "Доставка за 15 минут", tint: "pink" },
  { id: "lavka", name: "Яндекс Лавка", letter: "Л", bg: "#ffe14a", fg: "#333", cb: "7%", kind: "Кэшбэк", cond: "на продукты", desc: "Рядом с домом", tint: "yellow" },
  { id: "magnit-on", name: "Магнит", letter: "М", bg: "#e31e24", cb: "5%", kind: "Кэшбэк", cond: "в декабре", desc: "Доставка и магазины", tint: "green" },
  { id: "mvideo", name: "М.Видео", letter: "М", bg: "#ed1c24", cb: "5%", kind: "Кэшбэк", cond: "от 3 000 ₽", desc: "Техника и аксессуары", tint: "violet" },
  { id: "lamoda", name: "Lamoda", letter: "L", bg: "#111", cb: "15%", kind: "Кэшбэк", cond: "на первый заказ", desc: "Одежда и обувь", tint: "violet" },
  { id: "rzd", name: "РЖД", letter: "Р", bg: "#e21a1a", cb: "5%", kind: "Кэшбэк", cond: "на билеты", desc: "Поезда по России", tint: "orange" },
  { id: "gold", name: "Золотое Яблоко", letter: "З", bg: "#111", cb: "10%", kind: "Кэшбэк", cond: "до 31 декабря", desc: "Косметика", tint: "pink" },
  { id: "ozon", name: "Ozon", letter: "O", bg: "#005bff", cb: "5%", kind: "Кэшбэк", cond: "по вторникам", desc: "Маркетплейс", tint: "violet" },
  { id: "sber", name: "Анализы в СберЗдоровье", letter: "С", bg: "#21a038", cb: "35%", kind: "Кэшбэк", cond: "за одну покупку онлайн", desc: "Анализы", tint: "green" },
  { id: "lenta-d", name: "Лента Доставка", letter: "Л", bg: "#0b4da2", cb: "до 40%", kind: "Кэшбэк", cond: "за одну покупку онлайн", desc: "Доставка продуктов", tint: "violet" },
];

const brands = [
  { id: "samokat", name: "Самокат", letter: "С", bg: "#ff335f", cb: "10%" },
  { id: "pyaterochka", name: "Пятёрочка", letter: "П", bg: "#e30613", cb: "5%" },
  { id: "perekrestok", name: "Перекрёсток", letter: "Пе", bg: "#d0121a", cb: "5%" },
  { id: "magnit", name: "Магнит", letter: "М", bg: "#e31e24", cb: "5%" },
  { id: "vkusvill", name: "ВкусВилл", letter: "В", bg: "#2e9e4f", cb: "7%" },
  { id: "mvideo", name: "М.Видео", letter: "М", bg: "#ed1c24", cb: "5%" },
  { id: "lamoda", name: "Lamoda", letter: "L", bg: "#111", cb: "15%" },
  { id: "lenta", name: "Лента", letter: "Л", bg: "#0b4da2", cb: "4%" },
];

const pkNow = [
  { t: "Супермаркеты", letter: "С", bg: "#2e9e4f" },
  { t: "Кафе", letter: "К", bg: "#ff7a18" },
  { t: "Аптеки", letter: "А", bg: "#6d8ea0" },
  { t: "АЗС", letter: "А", bg: "#e2b31f", fg: "#333" },
];
const pkPrev = [
  { t: "Одежда", letter: "О", bg: "#7c5cbf" },
  { t: "Путешествия", letter: "П", bg: "#ff7a18" },
  { t: "Развлечения", letter: "Р", bg: "#d45d8c" },
  { t: "Связь", letter: "С", bg: "#f3b919", fg: "#333" },
];

const whens = [
  { id: "tonight", label: "Сегодня 19:00" },
  { id: "tomorrow", label: "Завтра 12:00" },
  { id: "saturday", label: "Суббота" },
];
const wheres = [
  { id: "home", label: "Дом" },
  { id: "work", label: "Работа" },
  { id: "route", label: "По пути" },
  { id: "mall", label: "ТЦ Европейский" },
];
const whys = [
  { id: "walk", label: "Прогулка" },
  { id: "pharm", label: "Аптека" },
  { id: "bar", label: "Бар" },
  { id: "dog", label: "С собакой" },
];

function load() {
  try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; }
  catch { return {}; }
}

const saved = load();
const state = {
  mode: "online",
  favs: ["pyaterochka"],
  pinned: false,
  pinActions: false,
  event: null,
  routeSaved: false,
  draft: { when: "tomorrow", where: "home", why: "walk", push: true },
  query: "",
  ...saved,
};
state.favs = Array.isArray(state.favs) ? state.favs : ["pyaterochka"];
state.draft = { when: "tomorrow", where: "home", why: "walk", push: true, ...(state.draft || {}) };

function persist() {
  sessionStorage.setItem(KEY, JSON.stringify({
    mode: state.mode,
    favs: state.favs,
    pinned: state.pinned,
    pinActions: state.pinActions,
    event: state.event,
    routeSaved: state.routeSaved,
    draft: state.draft,
  }));
}

const screen = document.getElementById("screen");
const phone = document.getElementById("phone");
const toastEl = document.getElementById("toast");
let toastTimer = 0;
let keepNext = false;

function icon(name, size = 22) {
  const p = {
    back: '<path d="M15 5 L8 12 L15 19"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M16 16 L20.5 20.5"/>',
    bell: '<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 18a2 2 0 0 0 4 0"/>',
    gift: '<rect x="4" y="10" width="16" height="9" rx="1.5"/><path d="M4 14h16M12 10v9M12 10c-2.5 0-4-2-3-3.5S12 7 12 10c0-3 2.2-4.2 3.2-3.4S14.5 10 12 10"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    scan: '<path d="M7 4H5a1 1 0 0 0-1 1v2M17 4h2a1 1 0 0 1 1 1v2M7 20H5a1 1 0 0 1-1-1v-2M17 20h2a1 1 0 0 0 1-1v-2M4 12h16"/>',
    fork: '<path d="M8 4v6a2 2 0 0 0 2 2V20"/><path d="M8 8h4"/><path d="M16 4c0 3-2 4-2 8v8"/>',
    pencil: '<path d="M13.5 6.5 17.5 10.5"/><path d="M5 19l1.2-4.2L15.8 5.2a1.4 1.4 0 0 1 2 0l1 1a1.4 1.4 0 0 1 0 2L8.2 18.8z"/>',
    lock: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>',
    safe: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="12" r="2.2"/>',
    send: '<path d="M5 12h12"/><path d="M13 6l6 6-6 6"/>',
    star: '<path d="M12 3.5l2.4 5 5.5.7-4 3.8.9 5.4L12 16.8 7.2 18.4l.9-5.4-4-3.8 5.5-.7z" fill="currentColor" stroke="none"/>',
    crown: '<path d="M4 16.5 6.2 8l3.3 4.2L12 6l2.5 6.2L17.8 8 20 16.5z" fill="currentColor" stroke="none"/>',
    heart: '<path d="M12 19s-7-4.2-7-8.2A3.6 3.6 0 0 1 12 8a3.6 3.6 0 0 1 7 2.8C19 14.8 12 19 12 19z"/>',
    heartOn: '<path d="M12 19s-7-4.2-7-8.2A3.6 3.6 0 0 1 12 8a3.6 3.6 0 0 1 7 2.8C19 14.8 12 19 12 19z" fill="currentColor" stroke="none"/>',
    pin: '<path d="M8 4h8l-1.2 6H18l-6 6.5L6 10h3.2z"/><path d="M12 16.5V21"/>',
    pinOn: '<path d="M8 4h8l-1.2 6H18l-6 6.5L6 10h3.2z" fill="currentColor" stroke="none"/><path d="M12 16.5V21"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    check: '<path d="M5 12.5 10 17l9-10"/>',
    basket: '<path d="M4 9h16l-1.4 9.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/>',
    cup: '<path d="M6 8h10v6a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z"/><path d="M16 9h2.2a2.2 2.2 0 0 1 0 4.4H16"/>',
    pill: '<rect x="3.5" y="9" width="17" height="6" rx="3" transform="rotate(-30 12 12)"/>',
    ticket: '<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/>',
    fuel: '<path d="M6 20V6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v14"/><path d="M14 10h2.2l2 2.2V18a1.5 1.5 0 0 1-3 0v-3"/>',
    home: '<path d="M4 11.5 12 4l8 7.5"/><path d="M7 10.5V20h10v-9.5"/>',
    shop: '<path d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 10 6 5h12l2 5"/><path d="M9 20v-5h6v5"/>',
    movie: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 6l2 4M14 6l2 4M3 12h18"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
  };
  const fill = name.endsWith("On") || name === "crown" || name === "star";
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[name] || ""}</svg>`;
}

function art(kind) {
  const paths = {
    milk: '<path d="M9 3h6v4l2 2v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-2z" fill="#fff" stroke="#333" stroke-width="1.4"/><path d="M9 8h6" stroke="#333" stroke-width="1.4"/>',
    bread: '<path d="M5 14c0-4 3-7 7-7s7 3 7 7v3H5z" fill="#f0c27a" stroke="#333" stroke-width="1.4"/><path d="M8 13h.1M12 12h.1M16 13h.1" stroke="#333" stroke-width="2" stroke-linecap="round"/>',
    cheese: '<path d="M4 18 12 5l8 13z" fill="#ffe08a" stroke="#333" stroke-width="1.4"/><circle cx="10" cy="14" r="1.2" fill="#333"/><circle cx="14" cy="12" r="1" fill="#333"/>',
    water: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" fill="#cfe8fb" stroke="#333" stroke-width="1.4"/>',
    apple: '<path d="M12 7c2-3 5-2 5 1-3 0-4 1-5 2-1-1-2-2-5-2 0-3 3-4 5-1z" fill="#7dbe4a"/><path d="M12 8c-3 1-6 5-5 10h10c1-5-2-9-5-10z" fill="#e24b4b" stroke="#333" stroke-width="1.2"/>',
    coffee: '<path d="M6 9h10v5a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="#6b3f2a"/><path d="M16 10h2a2 2 0 0 1 0 4h-2" stroke="#333" stroke-width="1.4" fill="none"/><path d="M8 4c.5 1.2-.2 2 .4 3M12 4c.5 1.2-.2 2 .4 3" stroke="#333" stroke-width="1.2" fill="none"/>',
    eggs: '<ellipse cx="9" cy="13" rx="3.2" ry="4.2" fill="#fff6df" stroke="#333" stroke-width="1.3"/><ellipse cx="14.5" cy="14" rx="3" ry="4" fill="#fff" stroke="#333" stroke-width="1.3"/>',
    chicken: '<path d="M6 15c0-4 3-7 7-7 3 0 4 2 5 2 2 0 2 3 1 4-1 3-3 5-6 5H9c-2 0-3-2-3-4z" fill="#f4c7a1" stroke="#333" stroke-width="1.3"/>',
    pasta: '<path d="M7 8c2 2 2 8 0 10M12 7c2 2 2 9 0 11M17 8c2 2 2 8 0 10" stroke="#e2b31f" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    yogurt: '<rect x="8" y="6" width="8" height="13" rx="3" fill="#f4f7ff" stroke="#333" stroke-width="1.3"/><path d="M8 10h8" stroke="#7aa2ff" stroke-width="2"/>',
    leaf: '<path d="M5 15c6-1 12-8 14-12-6 1-12 7-14 12z" fill="#3aaa5a" stroke="#333" stroke-width="1.2"/><path d="M8 14c3-2 6-5 8-8" stroke="#fff" stroke-width="1.2" fill="none"/>',
    fish: '<path d="M3 13c4-5 10-5 14-2l4-3v8l-4-3c-4 3-10 3-14 0z" fill="#7eb6d6" stroke="#333" stroke-width="1.2"/>',
    cup: '<path d="M7 7h8v7a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="#fff" stroke="#333" stroke-width="1.3"/><path d="M15 9h2a2 2 0 0 1 0 4h-2" stroke="#333" stroke-width="1.3" fill="none"/>',
    choco: '<rect x="6" y="7" width="12" height="11" rx="2" fill="#6b3a22"/><path d="M6 11h12M12 7v11" stroke="#c9896a" stroke-width="1.2"/>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[kind] || paths.basket || ""}</svg>`;
}

function logo(letter, bg, fg = "#fff", cls = "logo") {
  return `<span class="${cls}" style="background:${bg};color:${fg}">${letter}</span>`;
}

function byId(list, id) { return list.find((item) => item.id === id); }
function storeBy(id) { return byId(stores, id); }
function countOf(storeId) { return products.filter((p) => p.store === storeId).length; }

function favStores() {
  const list = stores.filter((s) => state.favs.includes(s.id));
  return list.length ? list : [stores[0]];
}
function shelfProducts() {
  const ids = new Set(favStores().map((s) => s.id));
  return products.filter((p) => ids.has(p.store));
}

function route() {
  const raw = (location.hash || "#/").slice(1);
  const [path, qs] = raw.split("?");
  const parts = path.split("/").filter(Boolean);
  return { parts, q: new URLSearchParams(qs || "") };
}

function open(path) { location.hash = path; }
function back() {
  if (history.length > 1) history.back();
  else location.hash = "/";
}

function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function appbar(title, backHash) {
  const backBtn = backHash === false
    ? `<span class="icon-btn ghost"></span>`
    : `<button class="icon-btn tap" data-act="back" aria-label="Назад">${icon("back")}</button>`;
  return `<header class="appbar">${backBtn}<h1>${title}</h1><span class="icon-btn ghost"></span></header>`;
}

function appbarSearch() {
  return `<header class="appbar appbar-plain">
    <button class="icon-btn tap" data-act="back" aria-label="Назад">${icon("back")}</button>
    <h1 class="sr">Кэшбэк</h1>
    <button class="icon-btn tap" data-go="/search" aria-label="Поиск">${icon("search")}</button>
  </header>`;
}

function segment() {
  const off = state.mode === "offline";
  return `<div class="seg-wrap"><div class="seg" role="tablist" aria-label="Режим выгоды">
    <span class="seg-thumb${off ? " is-offline" : ""}"></span>
    <button role="tab" aria-selected="${!off}" data-act="mode" data-mode="online">Онлайн</button>
    <button role="tab" aria-selected="${off}" data-act="mode" data-mode="offline">Офлайн</button>
  </div></div>`;
}

function goodsCard(p) {
  return `<button class="goods tap" data-go="/product/${p.id}">
    <span class="goods-pic">${art(p.kind)}<span class="cb-pill">${icon("crown", 12)} ${p.cb}</span></span>
    <span class="goods-name">${p.name}</span>
    <span class="goods-price">${p.price}</span>
  </button>`;
}

function offerCard(o) {
  const fg = o.fg || "#fff";
  return `<button class="ocard tap" data-go="/offer/${o.id}">
    <span class="ocard-tile" data-tint="${o.tint}">
      <span>
        <span class="ocard-value">${o.cb}</span>
        <span class="ocard-kind">${o.kind}</span>
        <span class="ocard-terms">${o.cond}</span>
      </span>
      <span class="ocard-logo" style="color:${fg};background:${o.bg}">${o.letter}</span>
    </span>
    <span class="ocard-caption">
      <span class="ocard-name">${o.name}</span>
      <span class="ocard-desc">${o.desc}</span>
    </span>
  </button>`;
}

function brandCard(b) {
  return `<button class="brand tap" data-go="/offer/${b.id}">
    <span class="brand-av" style="background:${b.bg};color:#fff">${b.letter}<span class="brand-pill">${b.cb}</span></span>
    <span class="brand-name">${b.name}</span>
  </button>`;
}

function stack(items) {
  return `<span class="stack">${items.map((c) => logo(c.letter, c.bg, c.fg || "#fff")).join("")}</span>`;
}

function heartBtn(id, on) {
  return `<button class="mini tap${on ? " is-on" : ""}" data-act="fav" data-id="${id}" aria-pressed="${on}" aria-label="В избранное">${icon(on ? "heartOn" : "heart", 18)}</button>`;
}

function scenarioBtn(id, ic, label) {
  return `<button class="nav-action tap" data-go="/scenario/${id}"><span class="nav-action-icon">${icon(ic, 24)}</span><span class="nav-action-label">${label}</span></button>`;
}

function todayRows() {
  const rows = [
    ["35%", "Анализы в СберЗдоровье", "Кэшбэк за одну покупку онлайн", "sber"],
    ["до 40%", "Лента Доставка", "Кэшбэк за одну покупку онлайн", "lenta-d"],
    ["10%", "Самокат", "На первый заказ", "samokat"],
    ["7%", "Яндекс Лавка", "На продукты", "lavka"],
  ];
  return rows.map(([cb, name, sub, id]) => `<button class="cell tap" data-go="/offer/${id}">
    <span class="cell-title"><b>${cb}</b> ${name}</span>
    <span class="cell-sub">${sub}</span>
  </button>`).join("");
}

function bank() {
  return `<div class="scroll">
    <div class="bank-top"><button class="pill tap" data-act="soon">${icon("bell", 18)} Все уведомления</button></div>
    <div class="bank-sheet">
      <div class="bank-head">
        <button class="avatar tap" data-act="soon" aria-label="Профиль">А</button>
        <button class="search-fake tap" data-go="/search">${icon("search", 20)} Поиск выгоды</button>
        <button class="gift tap" data-act="soon" aria-label="Подарки">${icon("gift", 22)}</button>
      </div>
      <div class="dots-acct" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
      <div class="balance">
        <span class="crown-pill">${icon("crown", 14)} 2 450 ₽</span>
        <div class="amount">12 424 ₽</div>
      </div>
      <div class="bank-card" aria-hidden="true"><div class="tcard"><span class="tmark">Т</span><span class="tmeta">Black</span></div></div>
      <div class="bank-panel">
        <div class="actions">
          ${[["plus", "Пополнить"], ["scan", "Скан"], ["send", "Перевести"]].map(([ic, label]) =>
            `<button class="action tap" data-act="soon"><span class="action-ico">${icon(ic, 26)}</span><span>${label}</span></button>`).join("")}
          <button class="action tap" data-act="soon"><span class="action-ico prem">${icon("star", 26)}</span><span>Прем</span></button>
        </div>
        <button class="tile tap" data-act="soon">
          <span class="tile-text"><span class="tile-title">Операции</span><span class="tile-sub">Траты в декабре 43 746 ₽</span></span>
          <span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>
        </button>
        <button class="tile tap" data-go="/kb?mode=online" aria-label="Кэшбэки и бонусы">
          <span class="tile-title">Кэшбэки<br>и бонусы</span>
          <span class="logos"><span class="badge">1</span>${logo("М", "#e31e24")}${logo("С", "#ff335f")}${logo("Л", "#ffe14a", "#333")}</span>
        </button>
        <button class="tile tap" data-act="soon">
          <span class="round">${icon("safe", 22)}</span>
          <span class="tile-text"><span class="tile-title">120 000 ₽</span><span class="tile-sub">Накопления</span></span>
        </button>
        <button class="tile tap" data-act="soon">
          <span class="round">${icon("card", 22)}</span>
          <span class="tile-text"><span class="tile-title">Кредиты</span><span class="tile-sub">Деньги от банка и рейтинг</span></span>
        </button>
      </div>
    </div>
  </div>`;
}

function onlineFeed() {
  const pinned = state.pinned ? `<section class="card">
      <div class="card-head"><div><h2>Закреплено</h2><p>${favStores().map((s) => s.name).join(", ")}</p></div></div>
      <div class="hscroll">${shelfProducts().slice(0, 8).map(goodsCard).join("")}</div>
    </section>` : "";
  const actions = state.pinActions ? `<div class="nav-actions">${scenarioBtn("instore", "shop", "В магазине")}${scenarioBtn("home", "home", "Домой")}${scenarioBtn("poster", "movie", "Афиша")}${scenarioBtn("event", "cal", "Событие")}</div>` : "";
  const days = [["Пн", "29"], ["Вт", "30"], ["Ср", "31"], ["Чт", "1"], ["Пт", "2", true]];
  return `<div class="hero">
      <div class="hero-title">Кэшбэк</div>
      <div class="hero-amount">1 328 ₽</div>
      <div class="nav-actions">
        <button class="nav-action tap" data-act="soon"><span class="nav-action-icon">${icon("send", 24)}</span><span class="nav-action-label">Потратить</span></button>
        <button class="nav-action tap is-disabled" data-act="soon"><span class="nav-action-icon"></span><span class="nav-action-label">Привилегии</span></button>
        <button class="nav-action tap" data-act="soon"><span class="nav-action-icon">${icon("fork", 24)}</span><span class="nav-action-label">Еда</span></button>
        <button class="nav-action tap" data-act="soon"><span class="nav-action-icon">${icon("pencil", 24)}</span><span class="nav-action-label">Изменить</span></button>
      </div>
    </div>
    <div class="pk">
      <button class="pk-tile tap" data-go="/pk">
        <span class="pk-top"><span class="pk-name">Повышенный кэшбэк в ноябре</span><span class="badge">1</span></span>
        <span class="btn-s">Выбрать</span>
      </button>
      <button class="pk-tile tap" data-go="/pk?month=prev">
        <span class="pk-name">Повышенный кэшбэк октябре</span>
        <span class="pk-stack"><i></i><i></i><i></i><i></i></span>
      </button>
    </div>
    ${pinned}${actions}
    <section class="card">
      <div class="card-head"><div><h2>Мое любимое</h2><p>Отмечайте бренды сердечком — их предложения появятся здесь</p></div></div>
    </section>
    <section class="card">
      <div class="card-head"><div><h2>Подарим кэшбэк 99% на Яндекс Плюс</h2><p>Если зайдёте сюда 5 дней подряд</p></div></div>
      <div class="days">${days.map(([d, n, on]) => `<div class="day${on ? " on" : ""}"><span>${d}</span><b>${n}</b>${on ? "" : `<small>${icon("lock", 14)}</small>`}</div>`).join("")}</div>
    </section>
    <section class="card">
      <div class="card-head"><div><h2>Доступно уже сегодня</h2></div></div>
      ${todayRows()}
    </section>`;
}

function offlineFeed() {
  const fav = favStores();
  const primary = fav[0];
  const loved = state.favs.includes(primary.id);
  const names = state.favs.length ? fav.map((s) => s.name).join(", ") : `${primary.name} · ближайший`;
  const goods = shelfProducts();
  return `
    <section class="card map-card">
      <div class="card-head">
        <div>
          <h2>Карта кэшбэка</h2>
          <p>Ближайшая точка по времени и гео</p>
        </div>
      </div>
      <div class="zones">
        ${zones.map((z) => `<button class="zone ${z.cls} tap" data-go="/zone/${z.id}">
          ${z.here ? `<span class="here">Вы здесь</span>` : ""}
          <span class="zone-kicker">${z.dist}</span>
          <span class="zone-title">${z.title}</span>
          <span class="zone-sub">${z.place}</span>
        </button>`).join("")}
      </div>
    </section>
    <section class="card shelf-card">
      <div class="card-head">
        <div>
          <h2>Товары рядом</h2>
          <p>${names}</p>
        </div>
        <div class="head-actions">
          ${heartBtn(primary.id, loved)}
          <button class="mini tap${state.pinned ? " is-on" : ""}" data-act="pin" aria-pressed="${state.pinned}" aria-label="Закрепить на главной">${icon(state.pinned ? "pinOn" : "pin", 20)}</button>
        </div>
      </div>
      <div class="hscroll" data-dots="goods">${goods.map(goodsCard).join("")}</div>
      <div class="dots" data-for="goods">${Array.from({ length: 5 }, () => "<span></span>").join("")}</div>
    </section>
    <section class="card">
      <div class="card-head">
        <div>
          <h2>Быстрые действия</h2>
          <p>${state.pinActions ? "Закреплены в кэшбэке" : "Можно закрепить в разделе"}</p>
        </div>
        <button class="mini tap${state.pinActions ? " is-on" : ""}" data-act="pin-actions" aria-pressed="${state.pinActions}" aria-label="Закрепить действия">${icon(state.pinActions ? "pinOn" : "pin", 20)}</button>
      </div>
      <div class="nav-actions in-card">
        ${scenarioBtn("instore", "shop", "Я в магазине")}
        ${scenarioBtn("home", "home", "Еду домой")}
        ${scenarioBtn("poster", "movie", "У афиши")}
        ${scenarioBtn("event", "cal", "Событие")}
      </div>
    </section>
    <button class="plan tap" data-go="/plan">
      <span><b>Спланировать поход за выгодой</b><small>${state.routeSaved ? "Маршрут сохранён · до 340 ₽" : "3 точки · до 340 ₽ кэшбэка"}</small></span>
      <span class="chev">${icon("chev")}</span>
    </button>
    ${state.event ? `<button class="event-card tap" data-go="/event">
      <span class="event-ico">${icon("cal", 20)}</span>
      <span class="grow"><b>${labelOf(whens, state.event.when)} · ${labelOf(wheres, state.event.where)}</b><small>${labelOf(whys, state.event.why)}${state.event.push ? " · напомним пушем" : ""}</small></span>
      ${icon("chev", 18)}
    </button>` : ""}
    <div class="card-head shelf-title"><div><h2>Магазины с товарами</h2><p>Рядом и у дома</p></div></div>
    <div class="hscroll" data-dots="stores">${stores.map((s) => {
      const on = state.favs.includes(s.id);
      return `<div class="store">
        <button class="store-top tap" data-go="/store/${s.id}">
          ${logo(s.letter, s.bg)}
          <span><b>${s.name}</b><small>${s.addr}</small></span>
        </button>
        ${heartBtn(s.id, on).replace('class="mini', 'class="mini heart-abs')}
        <button class="store-meta tap" data-go="/store/${s.id}">${countOf(s.id)} товаров с кэшбэком</button>
        <div class="dist">${s.dist} ${s.from}</div>
      </div>`;
    }).join("")}</div>
    <div class="card-head shelf-title"><div><h2>Места с выгодой</h2><p>От дома, работы и по пути</p></div></div>
    <div class="hscroll">${places.map((p) => `<button class="place tap" data-go="/place/${p.id}">
      <span class="place-top">${logo(p.letter, p.bg)}<span><b>${p.name}</b><small>${p.sub}</small></span></span>
      <span class="dist">${p.meta}</span>
    </button>`).join("")}</div>`;
}

function cashback() {
  return `${appbarSearch()}${segment()}<div class="scroll"><div class="feed">${state.mode === "offline" ? offlineFeed() : onlineFeed()}</div></div>`;
}

function labelOf(list, id) { return list.find((x) => x.id === id)?.label || ""; }

function pkScreen(month) {
  const prev = month === "prev";
  const items = prev ? pkPrev : pkNow;
  const title = prev ? "Ноябрь" : "Декабрь";
  const pct = prev ? ["5%", "7%", "5%", "3%"] : ["5%", "7%", "3%", "5%"];
  return `${appbar("Повышенный кэшбэк")}
    <div class="scroll">
      <div class="kv"><div class="big">${title}</div><p>${prev ? "Категории уже закрыты, смотрим как было." : "Четыре категории выбраны и действуют до конца месяца."}</p></div>
      ${items.map((c, i) => `<div class="list-row"><span class="logo" style="background:${c.bg};color:${c.fg || "#fff"}">${c.letter}</span><span class="grow"><b>${c.t}</b><small>Повышенный кэшбэк</small></span><b>${pct[i]}</b></div>`).join("")}
      <button class="btn tap" data-act="back">Понятно</button>
    </div>`;
}

function offerScreen(id) {
  const o = offers.find((x) => x.id === id) || brands.find((b) => b.id === id);
  if (!o) return missing();
  const cb = o.cb;
  const name = o.name;
  const cond = o.cond || "при оплате картой Т-Банка";
  const desc = o.desc || "Кэшбэк партнёра в этом месяце";
  return `${appbar(name)}
    <div class="scroll">
      <div class="kv">
        <div class="big">${cb}</div>
        <h2>${name}</h2>
        <p>${desc}. ${cond}.</p>
      </div>
      <div class="list-row"><span class="grow"><b>Как получить</b><small>Оплатите покупку картой Т-Банка. Кэшбэк придёт в раздел «Кэшбэки и бонусы».</small></span></div>
      <div class="list-row"><span class="grow"><b>Срок</b><small>До 31 декабря</small></span></div>
      <button class="btn tap" data-act="back">Понятно</button>
    </div>`;
}

function zoneScreen(id) {
  const z = byId(zones, id);
  if (!z) return missing();
  const nearStores = stores.filter((s) => s.zone === z.id);
  const nearPlaces = places.filter((p) => p.zone === z.id);
  return `${appbar(z.title)}
    <div class="scroll">
      <div class="map-hero" style="background:${z.bg}">
        <span class="pin"><span class="pin-dot"></span><span class="pin-label">${z.place} · ${z.dist}</span></span>
      </div>
      <div class="kv"><h2>${z.place}</h2><p>${z.geo}. ${z.note}.</p></div>
      ${z.store ? `<button class="btn tap" data-go="/store/${z.store}">Открыть товары</button>` : ""}
      <div class="section-label">Ещё в этой зоне</div>
      ${nearPlaces.map((p) => `<button class="list-row tap" data-go="/place/${p.id}">${logo(p.letter, p.bg)}<span class="grow"><b>${p.name}</b><small>${p.meta}</small></span>${icon("chev", 18)}</button>`).join("")}
      ${nearStores.filter((s) => s.id !== z.store).map((s) => `<button class="list-row tap" data-go="/store/${s.id}">${logo(s.letter, s.bg)}<span class="grow"><b>${s.name}</b><small>${s.dist} ${s.from} · ${countOf(s.id)} товаров</small></span>${icon("chev", 18)}</button>`).join("")}
    </div>`;
}

function storeScreen(id) {
  const s = storeBy(id);
  if (!s) return missing();
  const list = products.filter((p) => p.store === s.id);
  const on = state.favs.includes(s.id);
  const missed = s.id === "pyaterochka" ? `<div class="note"><b>В этом месяце мимо прошло 640 ₽</b>Кэшбэк был на товарах, которые вы обычно берёте здесь.</div>` : "";
  return `${appbar(s.name)}
    <div class="scroll">
      <div class="kv" style="display:flex;gap:12px;align-items:center">
        ${logo(s.letter, s.bg)}
        <div><h2 style="margin:0">${s.name}</h2><p style="margin:4px 0 0">${s.addr} · ${s.dist} ${s.from}</p></div>
      </div>
      ${missed}
      <div class="bleed-head" style="padding-top:16px"><div><h2>Товары с кэшбэком</h2><p>${list.length} в этой подборке</p></div>${heartBtn(s.id, on)}</div>
      <div class="hscroll">${list.map(goodsCard).join("")}</div>
      <button class="btn tap" data-act="pin-store" data-id="${s.id}">${state.pinned && state.favs.includes(s.id) ? "Подборка уже на главной" : "Закрепить подборку в кэшбэке"}</button>
    </div>`;
}

function placeScreen(id) {
  const p = byId(places, id);
  if (!p) return missing();
  const z = byId(zones, p.zone);
  return `${appbar(p.name)}
    <div class="scroll">
      <div class="map-hero" style="background:${z ? z.bg : "#eee"}">
        <span class="pin"><span class="pin-dot"></span><span class="pin-label">${p.meta}</span></span>
      </div>
      <div class="kv"><h2>${p.name}</h2><p>${p.sub}. Точка в зоне «${z ? z.title : ""}».</p></div>
      ${p.store ? `<button class="btn tap" data-go="/store/${p.store}">Товары в магазине</button>` : `<button class="btn tap" data-go="/zone/${p.zone}">Показать зону на карте</button>`}
    </div>`;
}

function productScreen(id) {
  const p = byId(products, id);
  if (!p) return missing();
  const s = storeBy(p.store);
  return `${appbar("Товар")}
    <div class="scroll">
      <div class="kv" style="display:flex;gap:14px;align-items:center">
        <span class="goods-pic" style="width:96px;height:96px;background:${p.tint};border-radius:20px;flex:none">${art(p.kind)}</span>
        <div><div class="cb-pill" style="position:static">${icon("crown", 12)} ${p.cb}</div><h2 style="margin-top:8px">${p.name}</h2><p>${p.price} в ${s.name}</p></div>
      </div>
      <div class="list-row"><span class="grow"><b>Где забрать</b><small>${s.addr} · ${s.dist} ${s.from}</small></span></div>
      <button class="btn tap" data-go="/store/${s.id}">Все товары магазина</button>
    </div>`;
}

function planScreen() {
  const stops = [
    ["Пятёрочка у дома", "180 м · 6 товаров с кэшбэком", "до 180 ₽"],
    ["Аптека 36,6", "260 м · 3% на чек", "до 90 ₽"],
    ["Додо Пицца", "420 м · 7% в зале", "до 70 ₽"],
  ];
  return `${appbar("Поход за выгодой")}
    <div class="scroll">
      <div class="kv"><h2>Маршрут на сегодня</h2><p>Собрали точки, где кэшбэк совпал с обычными покупками. Около 25 минут пешком.</p></div>
      <div class="timeline">
        ${stops.map((s, i) => `<div class="stop">
          <div class="stop-rail"><span class="stop-num">${i + 1}</span>${i < stops.length - 1 ? `<span class="stop-line"></span>` : ""}</div>
          <button class="stop-body tap" data-go="${i === 0 ? "/store/pyaterochka" : i === 1 ? "/place/home-pharm" : "/zone/food"}">
            <b>${s[0]}</b><small>${s[1]}</small><small>${s[2]}</small>
          </button>
        </div>`).join("")}
      </div>
      <div class="total"><span>Кэшбэк по маршруту</span><b>до 340 ₽</b></div>
      <button class="btn tap" data-act="save-route">${state.routeSaved ? "Маршрут сохранён" : "Сохранить маршрут"}</button>
    </div>`;
}

function scenarioScreen(id) {
  if (id === "instore") {
    const list = products.filter((p) => p.store === "pyaterochka").slice(0, 4);
    return `${appbar("Я в магазине")}
      <div class="scroll">
        <div class="kv"><div class="sub">Вы здесь · 40 м</div><h2>Пятёрочка, Тверская 12</h2><p>Кэшбэк 5% на товары ниже. Можно добавить категорию на дебетовую и кредитную на сегодня.</p></div>
        ${list.map((p) => `<button class="list-row tap" data-go="/product/${p.id}"><span class="goods-pic" style="width:48px;height:48px;border-radius:14px;background:${p.tint}">${art(p.kind)}</span><span class="grow"><b>${p.name}</b><small>${p.price}</small></span><span class="cb-pill" style="position:static">${p.cb}</span></button>`).join("")}
        <button class="btn tap" data-act="add-cards">Добавить в дебетовую и кредитную</button>
      </div>`;
  }
  if (id === "home") {
    return `${appbar("Еду домой")}
      <div class="scroll">
        <div class="kv"><h2>По пути, 18 минут</h2><p>Точки с кэшбэком, которые попадают в обычный маршрут домой.</p></div>
        <button class="list-row tap" data-go="/store/vkusvill">${logo("В", "#2e9e4f")}<span class="grow"><b>ВкусВилл</b><small>400 м по пути · ${countOf("vkusvill")} товаров</small></span>${icon("chev", 18)}</button>
        <button class="list-row tap" data-go="/store/pyaterochka">${logo("П", "#e30613")}<span class="grow"><b>Пятёрочка</b><small>у дома · ${countOf("pyaterochka")} товаров</small></span>${icon("chev", 18)}</button>
        <button class="btn tap" data-go="/plan">Собрать в один поход</button>
      </div>`;
  }
  if (id === "poster") {
    return `${appbar("Рядом с афишей")}
      <div class="scroll">
        <div class="kv"><h2>Сегодня рядом</h2><p>События, до которых есть кэшбэк, и место сразу после.</p></div>
        <button class="list-row tap" data-go="/place/route-karo">${logo("К", "#1f2a44")}<span class="grow"><b>Каро · 20:10</b><small>Кэшбэк 5% на билет · 1,1 км</small></span>${icon("chev", 18)}</button>
        <button class="list-row tap" data-go="/place/work-cafe">${logo("К", "#6b3f2a")}<span class="grow"><b>Кофемания после сеанса</b><small>7% навынос · 120 м от работы</small></span>${icon("chev", 18)}</button>
        <button class="btn tap" data-go="/zone/fun">Показать на карте</button>
      </div>`;
  }
  return `${appbar("Событие")}
    <div class="scroll">
      <div class="kv"><h2>Когда и куда</h2><p>Запомним точку и напомним. Карта кэшбэка откроется к этому времени.</p></div>
      <div class="field-label">Когда</div>
      <div class="chips">${whens.map((w) => `<button class="chip tap${state.draft.when === w.id ? " on" : ""}" data-act="draft" data-key="when" data-val="${w.id}">${w.label}</button>`).join("")}</div>
      <div class="field-label">Где</div>
      <div class="chips">${wheres.map((w) => `<button class="chip tap${state.draft.where === w.id ? " on" : ""}" data-act="draft" data-key="where" data-val="${w.id}">${w.label}</button>`).join("")}</div>
      <div class="field-label">Зачем</div>
      <div class="chips">${whys.map((w) => `<button class="chip tap${state.draft.why === w.id ? " on" : ""}" data-act="draft" data-key="why" data-val="${w.id}">${w.label}</button>`).join("")}</div>
      <button class="check tap${state.draft.push ? " on" : ""}" data-act="draft-push"><i>${state.draft.push ? icon("check", 16) : ""}</i><span>Напомнить пушем</span></button>
      <button class="btn tap" data-act="save-event">Запомнить</button>
    </div>`;
}

function eventScreen() { return scenarioScreen("event"); }

function searchScreen() {
  const q = state.query.trim().toLowerCase();
  const match = (s) => !q || s.toLowerCase().includes(q);
  const fo = offers.filter((o) => match(o.name) || match(o.desc));
  const fs = stores.filter((s) => match(s.name));
  const fz = zones.filter((z) => match(z.title) || match(z.place));
  const rows = [
    ...fo.map((o) => `<button class="list-row tap" data-go="/offer/${o.id}">${logo(o.letter, o.bg, o.fg || "#fff")}<span class="grow"><b>${o.name}</b><small>${o.cb} · ${o.desc}</small></span></button>`),
    ...fs.map((s) => `<button class="list-row tap" data-go="/store/${s.id}">${logo(s.letter, s.bg)}<span class="grow"><b>${s.name}</b><small>${s.dist} ${s.from}</small></span></button>`),
    ...fz.map((z) => `<button class="list-row tap" data-go="/zone/${z.id}"><span class="grow"><b>${z.title}</b><small>${z.place} · ${z.dist}</small></span></button>`),
  ];
  return `${appbar("Поиск")}
    <div class="scroll">
      <input class="search-input" placeholder="Магазин, товар, зона" value="${state.query.replace(/"/g, "&quot;")}" aria-label="Поиск">
      ${rows.length ? rows.join("") : `<div class="empty">Ничего не нашлось</div>`}
    </div>`;
}

function missing() {
  return `${appbar("Экран")}<div class="scroll"><div class="empty">Этого экрана нет в прототипе</div></div>`;
}

function view() {
  const { parts, q } = route();
  const [a, b] = parts;
  if (!a) return bank();
  if (a === "kb") {
    const mode = q.get("mode");
    if (mode === "online" || mode === "offline") state.mode = mode;
    return cashback();
  }
  if (a === "pk") return pkScreen(q.get("month"));
  if (a === "offer") return offerScreen(b);
  if (a === "zone") return zoneScreen(b);
  if (a === "store") return storeScreen(b);
  if (a === "place") return placeScreen(b);
  if (a === "product") return productScreen(b);
  if (a === "plan") return planScreen();
  if (a === "scenario") return b === "event" ? eventScreen() : scenarioScreen(b);
  if (a === "event") return eventScreen();
  if (a === "search") return searchScreen();
  return missing();
}

function paint(opts = {}) {
  const sc = screen.querySelector(".scroll");
  const y = sc ? sc.scrollTop : 0;
  const xs = [...screen.querySelectorAll(".hscroll")].map((el) => el.scrollLeft);
  const { parts } = route();
  phone.classList.toggle("tone-bank", parts.length === 0);
  const keep = opts.keep;
  screen.innerHTML = `<div class="view${keep ? " no-anim" : ""}">${view()}</div>`;
  hookDrag();
  if (keep) {
    const next = screen.querySelector(".scroll");
    if (next) next.scrollTop = y;
    screen.querySelectorAll(".hscroll").forEach((el, i) => { el.scrollLeft = xs[i] || 0; });
  }
  screen.querySelectorAll(".hscroll").forEach(syncDots);
  if (!keep && parts[0] === "search") screen.querySelector(".search-input")?.focus();
}

function syncDots(el) {
  const id = el.dataset.dots;
  if (!id) return;
  const dots = screen.querySelector(`.dots[data-for="${id}"]`);
  if (!dots) return;
  const max = el.scrollWidth - el.clientWidth;
  const n = dots.children.length;
  const i = max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (n - 1));
  [...dots.children].forEach((d, idx) => d.classList.toggle("on", idx === i));
}

function hookDrag() {
  screen.querySelectorAll(".hscroll").forEach((el) => {
    let pid = null;
    let startX = 0;
    let startLeft = 0;
    let moved = false;
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      pid = e.pointerId;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      moved = false;
    });
    el.addEventListener("pointermove", (e) => {
      if (pid !== e.pointerId) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) {
        moved = true;
        el.classList.add("is-drag");
        el.setPointerCapture(e.pointerId);
      }
      if (moved) el.scrollLeft = startLeft - dx;
    });
    const end = (e) => {
      if (pid !== e.pointerId) return;
      pid = null;
      el.classList.remove("is-drag");
      if (moved) {
        const block = (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          el.removeEventListener("click", block, true);
        };
        el.addEventListener("click", block, true);
      }
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("scroll", () => syncDots(el), { passive: true });
  });
}

function toggleFav(id) {
  const i = state.favs.indexOf(id);
  const store = storeBy(id);
  if (i >= 0) state.favs.splice(i, 1);
  else state.favs.push(id);
  persist();
  toast(i >= 0 ? `${store.name} убрали из отслеживаемых` : `${store.name}: следим за подборкой`);
  paint({ keep: true });
}

function onClick(e) {
  const actEl = e.target.closest("[data-act]");
  if (actEl) {
    const act = actEl.dataset.act;
    if (act === "back") { back(); return; }
    if (act === "soon") { toast("Недоступно в прототипе"); return; }
    if (act === "mode") {
      state.mode = actEl.dataset.mode;
      persist();
      history.replaceState(null, "", `#/kb?mode=${state.mode}`);
      paint();
      return;
    }
    if (act === "fav") { toggleFav(actEl.dataset.id); return; }
    if (act === "pin") {
      state.pinned = !state.pinned;
      persist();
      toast(state.pinned ? "Подборка закреплена в кэшбэке" : "Подборку сняли с главной");
      paint({ keep: true });
      return;
    }
    if (act === "pin-actions") {
      state.pinActions = !state.pinActions;
      persist();
      toast(state.pinActions ? "Действия закреплены в кэшбэке" : "Действия сняты с главной");
      paint({ keep: true });
      return;
    }
    if (act === "pin-store") {
      const id = actEl.dataset.id;
      if (!state.favs.includes(id)) state.favs.push(id);
      state.pinned = true;
      persist();
      toast("Подборка закреплена в кэшбэке");
      paint({ keep: true });
      return;
    }
    if (act === "save-route") {
      state.routeSaved = true;
      persist();
      toast("Маршрут сохранён");
      paint({ keep: true });
      return;
    }
    if (act === "add-cards") { toast("Категория «Продукты» на картах до конца дня"); return; }
    if (act === "draft") {
      state.draft[actEl.dataset.key] = actEl.dataset.val;
      persist();
      paint({ keep: true });
      return;
    }
    if (act === "draft-push") {
      state.draft.push = !state.draft.push;
      persist();
      paint({ keep: true });
      return;
    }
    if (act === "save-event") {
      state.event = { ...state.draft };
      state.mode = "offline";
      persist();
      toast("Событие записано. Напомним пушем");
      location.hash = "/kb?mode=offline";
      return;
    }
  }
  const go = e.target.closest("[data-go]");
  if (go) open(go.dataset.go);
}

function onInput(e) {
  if (!e.target.classList.contains("search-input")) return;
  state.query = e.target.value;
  const box = screen.querySelector(".scroll");
  const y = box.scrollTop;
  const focusAt = e.target.selectionStart;
  paint({ keep: true });
  const input = screen.querySelector(".search-input");
  if (input) {
    input.focus();
    input.setSelectionRange(focusAt, focusAt);
    screen.querySelector(".scroll").scrollTop = y;
  }
}

function tickClock() {
  const node = document.getElementById("clock");
  const d = new Date();
  node.textContent = d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
}

screen.addEventListener("click", onClick);
screen.addEventListener("input", onInput);
window.addEventListener("hashchange", () => paint());
if (!location.hash) history.replaceState(null, "", "#/");
tickClock();
setInterval(tickClock, 30000);
paint();
