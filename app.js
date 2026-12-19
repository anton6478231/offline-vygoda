const KEY = "offline-vygoda";
const ICONS = {
  food: "assets/inline/14.svg",
  location: "assets/inline/24.svg",
  gift: "assets/inline/02.svg",
  edit: "assets/inline/15.svg",
  "chevron-right": "assets/inline/23.svg",
  "heart-outline": "assets/inline/11.svg",
};

const logos = {
  pyaterochka: "assets/logos/pyaterochka.png",
  magnit: "assets/logos/magnit.png",
  magnit2: "assets/logos/magnit.png",
  vkusvill: "assets/logos/vkusvill.png",
  perekrestok: "assets/logos/perekrestok.png",
  samokat: "assets/logos/samokat.svg",
};

const zones = [
  { id: "grocery", title: "Продукты", cls: "is-grocery", dist: "180 м", place: "Пятёрочка", geo: "У дома · самый вероятный сейчас", note: "Кэшбэк 5% до 22:00", store: "pyaterochka" },
  { id: "food", title: "Еда / бар", cls: "is-food", dist: "420 м", place: "Surf Coffee", geo: "По пути, если едете домой", note: "7% в зале до 23:00", store: null },
  { id: "health", title: "Аптеки", cls: "is-health", dist: "260 м", place: "36,6", geo: "Рядом с домом", note: "3% на весь чек", store: null },
  { id: "fun", title: "Развлечения", cls: "is-fun", dist: "1,1 км", place: "Каро Фильм", geo: "Афиша на сегодня", note: "Сеанс 20:10 · кэшбэк 5%", store: null },
];

const stores = [
  { id: "pyaterochka", name: "Пятёрочка", in: "в Пятёрочке", dist: "180 м", from: "от дома", zone: "grocery", addr: "Тверская, 12", until: "сегодня до 22:00" },
  { id: "magnit", name: "Магнит", in: "в Магните", dist: "640 м", from: "от дома", zone: "grocery", addr: "Лесная, 5", until: "сегодня до 23:00" },
  { id: "magnit2", name: "Магнит", in: "в Магните", dist: "310 м", from: "от дома", zone: "grocery", addr: "Садовая-Кудринская, 8", until: "сегодня до 23:00" },
  { id: "vkusvill", name: "ВкусВилл", in: "во ВкусВилле", dist: "900 м", from: "по пути", zone: "grocery", addr: "Большая Никитская, 19", until: "сегодня до 22:00" },
  { id: "perekrestok", name: "Перекрёсток", in: "в Перекрёстке", dist: "1,2 км", from: "от работы", zone: "grocery", addr: "Пресненская наб., 2", until: "сегодня до 23:00" },
];

const products = [
  { id: "tasty", store: "pyaterochka", name: "Дрип-пакеты Tasty Coffee", cb: "5%", img: "https://ms-static-images.t-static.ru/partner-image780-607cd69f6d08427a8a022926376957dd.png" },
  { id: "carte", store: "pyaterochka", name: "Кофе Carte Noire", cb: "30%", img: "https://ms-static-images.t-static.ru/partner-image780-a5820ff4c10d430992bc3fad4c7e2c07.png" },
  { id: "hochland", store: "pyaterochka", name: "Hochland «Для кулинарии»", cb: "30%", img: "https://ms-static-images.t-static.ru/partner-image780-7e6338cda6c546d99c8f366552408eea.png" },
  { id: "gold", store: "magnit", name: "GOLD в Чижике", cb: "до 50%", img: "https://ms-static-images.t-static.ru/partner-image780-901d10c75b0545198f10f40a196ea210.png" },
  { id: "bruto", store: "magnit", name: "Bruto", cb: "до 35%", img: "https://ms-static-images.t-static.ru/partner-image780-78ccb7970a7a49dfa7d551e776a6595f.png" },
  { id: "magnit2-milk", store: "magnit2", name: "Молоко 3,2%", cb: "до 25%", img: "https://ms-static-images.t-static.ru/partner-image780-901d10c75b0545198f10f40a196ea210.png" },
  { id: "magnit2-bread", store: "magnit2", name: "Хлеб бородинский", cb: "до 15%", img: "https://ms-static-images.t-static.ru/partner-image780-78ccb7970a7a49dfa7d551e776a6595f.png" },
  { id: "savushkin", store: "vkusvill", name: "Сырки «Савушкин»", cb: "90%", img: "https://ms-static-images.t-static.ru/partner-image780-5670dd774bef48829a1e3bcd5ce67955.png" },
  { id: "fit", store: "vkusvill", name: "PERFECT FIT", cb: "до 15%", img: "https://ms-static-images.t-static.ru/partner-image780-385c3b80662c466eb660dcb625d42126.png" },
  { id: "delonghi", store: "perekrestok", name: "Кофемашины Delonghi", cb: "5 000 ₽", img: "https://ms-static-images.t-static.ru/partner-image780-9b551778ec0c4d0884cbcadd778190d8.png" },
  { id: "kenwood", store: "perekrestok", name: "Кухонная машина Kenwood", cb: "3 000 ₽", img: "https://ms-static-images.t-static.ru/partner-image780-4123eb315b974809b6c3c8be92af1650.png" },
];

const places = [
  { id: "home-shop", name: "Пятёрочка", meta: "180 м от дома", sub: "товары с кэшбэком 5%", zone: "grocery", store: "pyaterochka" },
  { id: "route-vv", name: "ВкусВилл", meta: "900 м по пути", sub: "7% на продукты", zone: "grocery", store: "vkusvill" },
  { id: "surf", name: "Surf Coffee", meta: "420 м по пути", sub: "7% в зале до 23:00", zone: "food", store: null },
  { id: "dodo", name: "Додо Пицца", meta: "510 м по пути", sub: "7% в зале", zone: "food", store: null },
  { id: "route-karo", name: "Каро Фильм", meta: "1,1 км по пути", sub: "Сеанс сегодня 20:10 · 5%", zone: "fun", store: null },
  { id: "home-pharm", name: "Аптека 36,6", meta: "260 м от дома", sub: "3% на чек", zone: "health", store: null },
  { id: "poster-cafe", name: "Кофейня", meta: "220 м от Каро", sub: "7% в зале до 23:00", zone: "food", store: null },
  { id: "poster-fun", name: "Карусель", meta: "340 м от Каро", sub: "Кэшбэк 5% на билет", zone: "fun", store: null },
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
];
const whys = [
  { id: "walk", label: "Прогулка" },
  { id: "pharm", label: "Аптека" },
  { id: "bar", label: "Бар" },
];
const reminderPlaces = [
  { id: "pyaterochka", label: "Пятёрочка", sub: "Тверская, 12 · кэшбэк 5%", go: "/store/pyaterochka" },
  { id: "pharm", label: "Аптека 36,6", sub: "3% на чек · 260 м от дома", go: "/place/home-pharm" },
  { id: "surf", label: "Surf Coffee", sub: "7% в зале · по пути", go: "/place/surf" },
];
const repeatKinds = [
  { id: "grocery", label: "Продукты у дома", sub: "Пятёрочка и соседние магазины", go: "/zone/grocery" },
  { id: "pharm", label: "Аптека", sub: "36,6 · 3% на чек", go: "/place/home-pharm" },
  { id: "food", label: "Кофе по пути", sub: "Surf Coffee · 7%", go: "/zone/food" },
];
const cadences = [
  { id: "saturday", label: "Каждую субботу", next: ["26 декабря", "2 января", "9 января"] },
  { id: "weekly", label: "Раз в неделю", next: ["27 декабря", "3 января", "10 января"] },
  { id: "weekdays", label: "По будням", next: ["21 декабря", "22 декабря", "23 декабря"] },
];

function load() {
  try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; }
  catch { return {}; }
}

const saved = load();
const state = {
  mode: "online",
  favs: [],
  shelf: "pyaterochka",
  pinned: false,
  pinActions: false,
  event: null,
  reminder: null,
  repeat: null,
  routeSaved: false,
  draft: { when: "tomorrow", where: "home", why: "walk", push: true },
  reminderDraft: { when: "tomorrow", place: "pyaterochka", push: true },
  repeatDraft: { cadence: "saturday", kind: "grocery", push: true },
  query: "",
  hidePins: false,
  routeTouch: null,
  routeZone: "all",
  routePick: 0,
  posterZone: "all",
  ...saved,
};
state.favs = Array.isArray(state.favs) ? state.favs : [];
state.draft = { when: "tomorrow", where: "home", why: "walk", push: true, ...(state.draft || {}) };
state.reminderDraft = { when: "tomorrow", place: "pyaterochka", push: true, ...(state.reminderDraft || {}) };
state.repeatDraft = { cadence: "saturday", kind: "grocery", push: true, ...(state.repeatDraft || {}) };

function persist() {
  sessionStorage.setItem(KEY, JSON.stringify({
    mode: state.mode,
    favs: state.favs,
    shelf: state.shelf,
    pinned: state.pinned,
    pinActions: state.pinActions,
    event: state.event,
    reminder: state.reminder,
    repeat: state.repeat,
    routeSaved: state.routeSaved,
    draft: state.draft,
    reminderDraft: state.reminderDraft,
    repeatDraft: state.repeatDraft,
    routeTouch: state.routeTouch,
    routeZone: state.routeZone,
    routePick: state.routePick,
    posterZone: state.posterZone,
  }));
}
state.hidePins = false;

const stage = document.getElementById("stage");
const bar = document.getElementById("bar");
const toastEl = document.getElementById("toast");
let toastTimer = 0;
const snaps = {};

function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function route() {
  const raw = (location.hash || "#/").replace(/^#/, "");
  const [path, qs] = raw.split("?");
  return { parts: path.split("/").filter(Boolean), q: new URLSearchParams(qs || "") };
}

function open(path) { location.hash = path; }
function back() {
  if (history.length > 1) history.back();
  else location.hash = "/";
}

function byId(list, id) { return list.find((item) => item.id === id); }
function storeBy(id) { return byId(stores, id); }
function countOf(storeId) { return products.filter((p) => p.store === storeId).length; }
function labelOf(list, id) { return list.find((x) => x.id === id)?.label || ""; }

function favStores() {
  return stores.filter((s) => state.favs.includes(s.id));
}
function recommendedStore() {
  return stores[0];
}
function shelfProducts() {
  const ids = new Set(favStores().map((s) => s.id));
  return products.filter((p) => ids.has(p.store));
}
function activeStore() {
  const list = favStores();
  if (!list.length) return recommendedStore();
  return list.find((s) => s.id === state.shelf) || list[0];
}
function shelfSwitch(list, current) {
  const items = list.length ? list : [current];
  return `<div class="ov-switch" role="tablist" aria-label="Магазины в подборке">${items.map((s) => {
    const on = s.id === current.id;
    return `<button type="button" class="ov-switch-btn tap${on ? " is-on" : ""}" role="tab" aria-selected="${on}" data-act="shelf" data-id="${s.id}"><b>${s.name}</b><small>${s.addr}</small></button>`;
  }).join("")}</div>`;
}

function ico(name, size) {
  return `<img src="${ICONS[name]}" alt="" width="${size}" height="${size}" draggable="false">`;
}
function logo(id) {
  return `<img class="ov-logo" src="${logos[id] || logos.pyaterochka}" alt="" draggable="false">`;
}
function heartIcon(on) {
  if (on) {
    return `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z" fill="#f52222"/></svg>`;
  }
  return ico("heart-outline", 20);
}
function chev() { return ico("chevron-right", 18); }

function productCard(p) {
  return `<div class="pcard pcard-compact"><button type="button" class="tap pcard-main" data-go="/product/${p.id}">
    <div class="pcard-tile"><img class="pcard-image" src="${p.img}" alt="" draggable="false"><span class="pcard-pill ov-pill">${p.cb}</span></div>
    <div class="pcard-caption"><div class="pcard-name">${p.name}</div><div class="pcard-pay">Кэшбэк ${p.cb}</div></div>
  </button></div>`;
}

function switchHtml() {
  const off = state.mode === "offline";
  return `<div class="mode-switch${off ? " is-offline" : ""}" role="tablist" aria-label="Режим выгоды">
    <i aria-hidden="true"></i>
    <button type="button" role="tab" aria-selected="${!off}" data-act="mode" data-mode="online">Онлайн</button>
    <button type="button" role="tab" aria-selected="${off}" data-act="mode" data-mode="offline">Офлайн</button>
  </div>`;
}

function simpleBar(title) {
  return `<header class="appbar is-solid"><div class="appbar-controls">
    <div class="appbar-left"><button type="button" class="tap appbar-btn glass" aria-label="Назад" data-kind="back"><span class="ico is-inline" style="height:24px;width:24px"><img src="assets/inline/10.svg" alt="" draggable="false"></span></button></div>
    <div class="appbar-center"><div class="appbar-title is-visible">${title}</div></div>
    <div class="appbar-right"></div>
  </div></header>`;
}

function pickBar() {
  return `<header class="appbar is-solid is-pick"><div class="appbar-controls">
    <div class="appbar-left"><button type="button" class="tap appbar-btn glass" aria-label="Назад" data-kind="back"><span class="ico is-inline" style="height:24px;width:24px"><img src="assets/inline/10.svg" alt="" draggable="false"></span></button><span class="ov-kicker">Рядом с вами</span></div>
    <div class="appbar-center"></div>
    <div class="appbar-right"></div>
  </div></header>`;
}

function cashbackBar() {
  bar.innerHTML = snaps.mainBar;
  const title = bar.querySelector(".appbar-title");
  if (title) title.hidden = true;
  const heart = bar.querySelector(".heart-btn");
  if (heart) heart.classList.add("is-off");
  const center = bar.querySelector(".appbar-center");
  if (center) center.insertAdjacentHTML("afterbegin", switchHtml());
}

function page(inner, pageClass = "") {
  return `<main class="page main has-appbar is-front${pageClass ? ` ${pageClass}` : ""}"><div class="main-inner">${inner}</div></main>`;
}

function goodsWord(n) {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return "товар";
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return "товара";
  return "товаров";
}

function cityMap(active, screen = false) {
  const filtering = !screen && active && active !== "all";
  const pinZone = screen && active && active !== "all" ? active : null;
  const rot = -0.11;
  const tilt = 0.56;
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  const P = (x, y, z = 0) => [x * c - y * s, (x * s + y * c) * tilt - z];
  const poly = (pts) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const slab = (x, y, w, d, fill, z = 0) => `<polygon points="${poly([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)])}" fill="${fill}"/>`;
  const depth = (x, y) => x * s + y * c;
  const view = { x0: 91.5, y0: -5.06, vw: 93.63, vh: 109.85 };
  const palette = {
    grocery: { wall: "#f7f4ef", side: "#e4ddd2", tint: "#b7e4c0", dot: "#3cba6a" },
    food: { wall: "#fbf3ea", side: "#edd9c4", tint: "#ffc999", dot: "#f08a3c" },
    health: { wall: "#f7fbfc", side: "#d5e4ec", tint: "#c5e0f4", dot: "#3d9aaa" },
    fun: { wall: "#fbf3f6", side: "#f0d5e0", tint: "#f7b4ce", dot: "#e25590" },
  };
  const zoneAt = (x, y) => {
    if (x < 118) return "grocery";
    if (y < 60) return "food";
    if (y < 130) return "health";
    return "fun";
  };
  function windows(x, y, w, d, h) {
    const cols = Math.max(2, Math.round(w / 7));
    const rows = h > 8 ? 2 : 1;
    let svg = "";
    for (let row = 0; row < rows; row += 1) {
      const z0 = h * (0.34 + row * 0.28);
      const z1 = z0 + Math.min(2.2, h * 0.2);
      for (let i = 0; i < cols; i += 1) {
        const x0 = x + w * (i + 0.7) / (cols + 0.5) - 1;
        const glass = [P(x0, y + d + 0.2, z0), P(x0 + 2.3, y + d + 0.2, z0), P(x0 + 2.3, y + d + 0.2, z1), P(x0, y + d + 0.2, z1)];
        const shine = [P(x0 + 0.25, y + d + 0.28, z1 - 0.35), P(x0 + 1.15, y + d + 0.28, z1 - 0.35), P(x0 + 1.15, y + d + 0.28, z0 + (z1 - z0) * 0.45), P(x0 + 0.25, y + d + 0.28, z0 + (z1 - z0) * 0.45)];
        svg += `<polygon points="${poly(glass)}" fill="#c5e8f6"/><polygon points="${poly(shine)}" fill="rgba(255,255,255,.8)"/>`;
      }
    }
    return svg;
  }
  function buildingSvg(x, y, w, d, h, wall, side, roof, extra = "", bare = false) {
    const top = [P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h)];
    const south = [P(x, y + d, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x, y + d, h)];
    const west = [P(x, y, 0), P(x, y + d, 0), P(x, y + d, h), P(x, y, h)];
    const [sx, sy] = P(x + w / 2, y + d / 2, 0);
    const [hx, hy] = P(x + w * 0.34, y + d * 0.3, h + 0.2);
    const doorW = Math.min(3.4, w * 0.24);
    const doorX = x + w * 0.5 - doorW / 2;
    const door = [P(doorX, y + d + 0.25, 0), P(doorX + doorW, y + d + 0.25, 0), P(doorX + doorW, y + d + 0.25, h * 0.4), P(doorX, y + d + 0.25, h * 0.4)];
    const [kx, ky] = P(doorX + doorW * 0.78, y + d + 0.35, h * 0.18);
    const front = !bare && h >= 4 ? `${windows(x, y, w, d, h)}<polygon points="${poly(door)}" fill="#6d6258"/><circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="0.45" fill="#ffdd2d"/>` : "";
    return `<ellipse cx="${sx.toFixed(1)}" cy="${(sy + 1.6).toFixed(1)}" rx="${(Math.max(w, d) * 0.55).toFixed(1)}" ry="2.3" fill="rgba(0,16,36,.12)"/><polygon points="${poly(west)}" fill="${side}"/><polygon points="${poly(west)}" fill="url(#ov-shade)"/><polygon points="${poly(south)}" fill="${wall}"/><polygon points="${poly(south)}" fill="url(#ov-light)"/><polygon points="${poly(top)}" fill="${roof}"/><polygon points="${poly(top)}" fill="url(#ov-light)"/><ellipse cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" rx="${(w * 0.22).toFixed(1)}" ry="1.5" fill="rgba(255,255,255,.42)"/>${front}${extra}`;
  }
  function awning(x, y, w, d, h, a = "#f08a3c", b = "#fff7f0") {
    const z = h * 0.55;
    let svg = "";
    const stripes = 6;
    for (let i = 0; i < stripes; i += 1) {
      const x0 = x + (w * i) / stripes;
      const x1 = x + (w * (i + 1)) / stripes;
      svg += `<polygon points="${poly([P(x0, y + d * 0.15, z), P(x1, y + d * 0.15, z), P(x1, y + d + 2.8, z - 1.4), P(x0, y + d + 2.8, z - 1.4)])}" fill="${i % 2 ? b : a}"/>`;
    }
    return svg;
  }
  function tentSvg(x, y, w, d, color, goods) {
    const pole = 6.4;
    const peak = 9.6;
    const mid = y + d * 0.42;
    const stripes = 5;
    let poles = "";
    [[x, y], [x + w, y], [x, y + d], [x + w, y + d]].forEach(([px, py]) => {
      const a = P(px, py, 0);
      const b = P(px, py, pole);
      poles += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#b9a48c" stroke-width="1.15" stroke-linecap="round"/>`;
    });
    const back = `<polygon points="${poly([P(x, y, pole), P(x + w, y, pole), P(x + w, mid, peak), P(x, mid, peak)])}" fill="${color}"/>`;
    let roof = "";
    let skirt = "";
    for (let i = 0; i < stripes; i += 1) {
      const x0 = x + (w * i) / stripes;
      const x1 = x + (w * (i + 1)) / stripes;
      const fill = i % 2 ? "#fffdf8" : color;
      roof += `<polygon points="${poly([P(x0, mid, peak), P(x1, mid, peak), P(x1, y + d, pole), P(x0, y + d, pole)])}" fill="${fill}"/>`;
      skirt += `<polygon points="${poly([P(x0, y + d + 0.15, pole - 0.15), P(x1, y + d + 0.15, pole - 0.15), P(x1, y + d + 0.15, pole - 2.1), P(x0, y + d + 0.15, pole - 2.1)])}" fill="${fill}"/>`;
    }
    const counter = buildingSvg(x + 1.4, y + 1.2, w - 2.8, d * 0.62, 1.7, "#f6f0e6", "#e6dccb", "#fffaf3", "", true);
    let balls = "";
    goods.forEach((fill, i) => {
      const [cx, cy] = P(x + 2.2 + (w - 4.4) * (i + 0.5) / goods.length, y + d * 0.5, 3.4);
      balls += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="1.7" fill="${fill}"/><circle cx="${(cx - 0.45).toFixed(1)}" cy="${(cy - 0.55).toFixed(1)}" r="0.5" fill="rgba(255,255,255,.75)"/>`;
    });
    return counter + poles + back + roof + skirt + balls;
  }
  function crossMark(x, y, z, size, color) {
    const [cx, cy] = P(x, y, z);
    return `<path d="M${(cx - size).toFixed(1)} ${cy.toFixed(1)} h${(size * 2).toFixed(1)} M${cx.toFixed(1)} ${(cy - size).toFixed(1)} v${(size * 2).toFixed(1)}" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  function crossBadge(x, y, z, size) {
    const [cx, cy] = P(x, y, z);
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(size + 2).toFixed(1)}" fill="#fff"/>${crossMark(x, y, z, size, "#149a8c")}`;
  }
  function treeSvg(x, y) {
    const [cx, cy] = P(x, y, 0);
    const crown = cy - 5.2;
    return `<ellipse cx="${cx.toFixed(1)}" cy="${(cy + 0.6).toFixed(1)}" rx="4.2" ry="1.6" fill="rgba(0,16,36,.13)"/><rect x="${(cx - 0.7).toFixed(1)}" y="${(crown + 2.4).toFixed(1)}" width="1.4" height="4.2" rx="0.6" fill="#c9854a"/><circle cx="${(cx - 1.8).toFixed(1)}" cy="${(crown + 1.2).toFixed(1)}" r="3.3" fill="#5eaf52"/><circle cx="${(cx + 1.9).toFixed(1)}" cy="${(crown + 0.6).toFixed(1)}" r="3.1" fill="#6fbe60"/><circle cx="${cx.toFixed(1)}" cy="${(crown - 1.1).toFixed(1)}" r="3.5" fill="#8ed17a"/><circle cx="${(cx - 1.1).toFixed(1)}" cy="${(crown - 2.2).toFixed(1)}" r="1.5" fill="rgba(255,255,255,.55)"/>`;
  }
  function umbrella(x, y, color) {
    const [cx, cy] = P(x, y, 0);
    return `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="4.2" ry="1.6" fill="rgba(0,16,36,.12)"/><line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(cy - 8).toFixed(1)}" stroke="#a56b42" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="${cx.toFixed(1)}" cy="${(cy - 8.1).toFixed(1)}" rx="6.4" ry="2.8" fill="${color}"/><ellipse cx="${(cx - 1.4).toFixed(1)}" cy="${(cy - 9).toFixed(1)}" rx="2.4" ry="1.1" fill="rgba(255,255,255,.45)"/>`;
  }
  function lampSvg(x, y) {
    const [bx, by] = P(x, y, 0);
    const [tx, ty] = P(x, y, 8.2);
    return `<line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="#d5dbe2" stroke-width="1.15" stroke-linecap="round"/><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3.6" fill="rgba(255,221,45,.28)"/><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="2.15" fill="#ffdd2d"/><circle cx="${(tx - 0.6).toFixed(1)}" cy="${(ty - 0.7).toFixed(1)}" r="0.7" fill="#fff"/>`;
  }
  function carSvg(x, y, color) {
    const [cx, cy] = P(x, y, 1.1);
    return `<ellipse cx="${cx.toFixed(1)}" cy="${(cy + 2.4).toFixed(1)}" rx="6.4" ry="1.8" fill="rgba(0,16,36,.14)"/><rect x="${(cx - 6.2).toFixed(1)}" y="${(cy - 3.6).toFixed(1)}" width="12.4" height="6.4" rx="2.6" fill="${color}"/><rect x="${(cx - 2.4).toFixed(1)}" y="${(cy - 2.7).toFixed(1)}" width="5.4" height="3.1" rx="1.1" fill="rgba(255,255,255,.78)"/><circle cx="${(cx - 3.4).toFixed(1)}" cy="${(cy + 2.2).toFixed(1)}" r="1.35" fill="#333"/><circle cx="${(cx + 3.4).toFixed(1)}" cy="${(cy + 2.2).toFixed(1)}" r="1.35" fill="#333"/>`;
  }
  function cupSvg(x, y) {
    const [cx, cy] = P(x, y, 0);
    return `<ellipse cx="${cx.toFixed(1)}" cy="${(cy + 1.5).toFixed(1)}" rx="2.2" ry="0.8" fill="rgba(0,16,36,.12)"/><rect x="${(cx - 1.5).toFixed(1)}" y="${(cy - 3.2).toFixed(1)}" width="3" height="4.2" rx="1" fill="#fff"/><ellipse cx="${cx.toFixed(1)}" cy="${(cy - 3.1).toFixed(1)}" rx="1.5" ry="0.7" fill="#6b3a22"/><ellipse cx="${(cx - 0.4).toFixed(1)}" cy="${(cy - 3.4).toFixed(1)}" rx="0.55" ry="0.28" fill="rgba(255,255,255,.7)"/>`;
  }
  function balloonSvg(x, y, color) {
    const [cx, cy] = P(x, y, 0);
    return `<path d="M${cx.toFixed(1)} ${(cy - 1).toFixed(1)} q1.2 3 0 6" fill="none" stroke="#9299a2" stroke-width="0.45"/><ellipse cx="${cx.toFixed(1)}" cy="${(cy - 4.6).toFixed(1)}" rx="2.3" ry="2.9" fill="${color}"/><ellipse cx="${(cx - 0.7).toFixed(1)}" cy="${(cy - 5.6).toFixed(1)}" rx="0.7" ry="1" fill="rgba(255,255,255,.55)"/>`;
  }
  function wheelSvg(x, y) {
    const [bx, by] = P(x, y, 0);
    const r = 12.4;
    const hy = by - r - 4;
    let spokes = "";
    for (let i = 0; i < 8; i += 1) {
      const a = (Math.PI * 2 * i) / 8 - Math.PI / 2;
      const gx = bx + Math.cos(a) * (r - 1.2);
      const gy = hy + Math.sin(a) * (r - 1.2) * 0.46;
      spokes += `<line x1="${bx.toFixed(1)}" y1="${hy.toFixed(1)}" x2="${gx.toFixed(1)}" y2="${gy.toFixed(1)}" stroke="rgba(255,255,255,.85)" stroke-width="0.9"/>`;
      spokes += `<rect x="${(gx - 1.7).toFixed(1)}" y="${(gy + 0.2).toFixed(1)}" width="3.5" height="3" rx="1.1" fill="${i % 2 ? "#ffdd2d" : "#fff"}" stroke="#e25590" stroke-width="0.45"/>`;
    }
    return `<ellipse cx="${bx.toFixed(1)}" cy="${(by + 1.2).toFixed(1)}" rx="9" ry="2.4" fill="rgba(0,16,36,.12)"/><polygon points="${(bx - 6).toFixed(1)},${by.toFixed(1)} ${(bx - 1.4).toFixed(1)},${(hy + 2).toFixed(1)} ${(bx + 1.4).toFixed(1)},${(hy + 2).toFixed(1)} ${(bx - 2.6).toFixed(1)},${by.toFixed(1)}" fill="#e7edf2"/><polygon points="${(bx + 6.4).toFixed(1)},${by.toFixed(1)} ${(bx + 1.4).toFixed(1)},${(hy + 2).toFixed(1)} ${(bx - 1.4).toFixed(1)},${(hy + 2).toFixed(1)} ${(bx + 2.8).toFixed(1)},${by.toFixed(1)}" fill="#d5dee6"/><circle cx="${bx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${(r + 1.3).toFixed(1)}" fill="none" stroke="#fff" stroke-width="3.4"/><circle cx="${bx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${r}" fill="rgba(226,85,144,.12)" stroke="#e25590" stroke-width="2"/><circle cx="${bx.toFixed(1)}" cy="${hy.toFixed(1)}" r="2.5" fill="#ffdd2d"/><circle cx="${(bx - 0.7).toFixed(1)}" cy="${(hy - 0.8).toFixed(1)}" r="0.7" fill="#fff"/>${spokes}`;
  }
  const pieces = [];
  const push = (zone, x, y, svg) => pieces.push({ zone, key: depth(x, y), svg });
  const look = (id) => palette[id];
  [
    ["food", 146, 6, 16, 12, 7, "#f3c09a"],
    ["food", 164, 24, 12, 11, 6, "#e8b88a"],
    ["health", 150, 108, 16, 12, 7, "#d5e4ee"],
    ["fun", 148, 184, 16, 12, 6, "#f3c4d6"],
  ].forEach(([zone, x, y, w, d, h, roof]) => {
    push(zone, x + w, y + d, buildingSvg(x, y, w, d, h, look(zone).wall, look(zone).side, roof));
  });
  const shopX = 88;
  const shopY = 52;
  const shopW = 26;
  const shopD = 14;
  const shopH = 6.4;
  const shopFront = `<polygon points="${poly([P(shopX + 1.6, shopY + shopD + 0.2, 1.1), P(shopX + shopW - 1.6, shopY + shopD + 0.2, 1.1), P(shopX + shopW - 1.6, shopY + shopD + 0.2, 4.6), P(shopX + 1.6, shopY + shopD + 0.2, 4.6)])}" fill="#d7f1fb"/><polygon points="${poly([P(shopX + 2, shopY + shopD + 0.35, 3.5), P(shopX + 6.2, shopY + shopD + 0.35, 3.5), P(shopX + 6.2, shopY + shopD + 0.35, 4.4), P(shopX + 2, shopY + shopD + 0.35, 4.4)])}" fill="rgba(255,255,255,.8)"/><polygon points="${poly([P(shopX + 3, shopY + shopD + 0.3, 5), P(shopX + shopW - 3, shopY + shopD + 0.3, 5), P(shopX + shopW - 3, shopY + shopD + 0.3, 6.6), P(shopX + 3, shopY + shopD + 0.3, 6.6)])}" fill="#ffdd2d"/>`;
  push("grocery", shopX + shopW, shopY + shopD, buildingSvg(shopX, shopY, shopW, shopD, shopH, "#fff", "#f3eee6", "#3cba6a", shopFront + awning(shopX, shopY, shopW, shopD, shopH, "#ffdd2d", "#3cba6a"), true));
  push("grocery", 112, 40, tentSvg(88, 16, 24, 12, "#e23d32", ["#e23d32", "#f08a3c", "#ffdd2d", "#e23d32", "#f08a3c"]));
  push("grocery", 114, 124, tentSvg(88, 96, 24, 12, "#3cba6a", ["#3cba6a", "#8ed17a", "#6fbe60", "#3cba6a"]));
  push("grocery", 116, 168, tentSvg(90, 142, 22, 11, "#f08a3c", ["#f08a3c", "#ffdd2d", "#e23d32", "#ffb020"]));
  [[94, 70, "#e23d32"], [101, 72, "#f08a3c"], [108, 70, "#6fbe60"]].forEach(([x, y, color], i) => {
    push("grocery", x + 4, y + 3, buildingSvg(x, y, 3.6, 2.6, 1.8 + (i % 2) * 0.6, color, "#e7d8c4", "#fff6ea", "", true));
  });
  const cafeX = 148;
  const cafeY = 28;
  push("food", cafeX + 22, cafeY + 16, buildingSvg(cafeX, cafeY, 20, 14, 7.2, look("food").wall, look("food").side, "#f08a3c", awning(cafeX, cafeY, 20, 14, 7.2)));
  push("food", 168, 46, umbrella(166, 46, "#f08a3c"));
  push("food", 176, 40, umbrella(174, 38, "#ffdd2d"));
  const pharm = { x: 146, y: 84, w: 22, d: 16, h: 10 };
  push("health", pharm.x + pharm.w, pharm.y + pharm.d, buildingSvg(pharm.x, pharm.y, pharm.w, pharm.d, pharm.h, "#f8fbfc", "#d7e5ec", "#f4fbfb", crossBadge(pharm.x + pharm.w / 2, pharm.y + pharm.d / 2, pharm.h + 0.3, 3.4)));
  push("fun", 168, 162, buildingSvg(146, 150, 18, 11, 4.4, "#fff", "#f6d7e4", "#eea4c4", [0, 1, 2, 3, 4].map((i) => {
    const [mx, my] = P(146 + 18 * (i + 0.5) / 5, 161.2, 5);
    return `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="0.85" fill="#ffdd2d"/><circle cx="${(mx - 0.25).toFixed(1)}" cy="${(my - 0.3).toFixed(1)}" r="0.28" fill="#fff"/>`;
  }).join("")));
  push("fun", 160, 174, wheelSvg(146, 166));
  [[166, 12], [158, 116], [162, 190]].forEach(([x, y]) => {
    push(zoneAt(x, y), x, y, treeSvg(x, y));
  });
  [[114.5, 24], [114.5, 78], [114.5, 128], [141.5, 20], [141.5, 100], [141.5, 158]].forEach(([x, y]) => push("road", x, y, lampSvg(x, y)));
  [[124, 22, "#ffdd2d"], [125, 100, "#e85d4c"], [127, 158, "#5b8def"], [170, 66, "#ffdd2d"]].forEach(([x, y, color]) => {
    push("road", x, y, carSvg(x, y, color));
  });
  push("food", 170, 48, cupSvg(168, 48));
  push("food", 178, 42, cupSvg(176, 40));
  push("fun", 154, 176, balloonSvg(150, 176, "#ffdd2d"));
  push("fun", 158, 180, balloonSvg(156, 180, "#e25590"));
  const [dotX, dotY] = P(96, 74, 0);
  push("grocery", 96, 74, `<circle cx="${dotX.toFixed(1)}" cy="${dotY.toFixed(1)}" r="2.2" fill="#ffdd2d" stroke="#fff" stroke-width="0.8"/>`);
  pieces.sort((a, b) => a.key - b.key);

  const grounds = {
    grocery: [slab(0, 0, 118, 210, "#f4e4c4"), slab(86, 10, 28, 168, "#f8edd4", 0.04)],
    food: [slab(140, 0, 90, 60, palette.food.tint), slab(160, 34, 22, 18, "#ffd8b0", 0.15)],
    health: [slab(140, 76, 90, 54, palette.health.tint)],
    fun: [slab(140, 146, 90, 70, palette.fun.tint), slab(150, 162, 28, 24, "#f8c6da", 0.12)],
  };
  const ground = Object.entries(grounds).map(([id, parts]) => {
    const dim = filtering && id !== active;
    return `<g class="zone-ground${dim ? " is-dim" : ""}">${parts.join("")}</g>`;
  }).join("");
  const roadSvg = [
    slab(114, 0, 4, 210, "#d7e0d4", 0.08),
    slab(140, 0, 4.5, 210, "#d7e0d4", 0.08),
    slab(118, 0, 22, 210, "#b4c0cb", 0.16),
    slab(120.4, 0, 17.2, 210, "#e5ebf1", 0.32),
    slab(140, 60, 90, 16, "#b4c0cb", 0.16),
    slab(140, 62.4, 90, 11.2, "#e5ebf1", 0.32),
    slab(140, 130, 90, 16, "#b4c0cb", 0.16),
    slab(140, 132.4, 90, 11.2, "#e5ebf1", 0.32),
  ];
  for (let y = 8; y < 200; y += 12) roadSvg.push(slab(127.6, y, 2.4, 5.6, "#fff", 0.48));
  for (let x = 148; x < 210; x += 12) {
    roadSvg.push(slab(x, 66.4, 5.2, 2.2, "#fff", 0.48));
    roadSvg.push(slab(x, 136.4, 5.2, 2.2, "#fff", 0.48));
  }
  const body = pieces.map((piece) => {
    const dim = filtering && piece.zone !== "road" && piece.zone !== active;
    return `<g class="piece${dim ? " is-dim" : ""}">${piece.svg}</g>`;
  }).join("");
  const hits = [
    [0, 0, 118, 210, "grocery"],
    [140, 0, 90, 60, "food"],
    [140, 76, 90, 54, "health"],
    [140, 146, 90, 70, "fun"],
  ].map(([x, y, w, d, id]) => {
    const z = zones.find((item) => item.id === id);
    const action = screen ? `data-act="filter" data-zone="${id}"` : `data-go="/zone/${id}"`;
    return `<polygon class="ov-hit" points="${poly([P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)])}" ${action} role="button" aria-label="${z.title}"></polygon>`;
  }).join("");
  const pyat = products.filter((item) => item.store === "pyaterochka").length;
  const pinAt = (x, y, z = 0) => {
    const [sx, sy] = P(x, y, z);
    return `left:${((sx - view.x0) / view.vw * 100).toFixed(1)}%;top:${((sy - view.y0) / view.vh * 100).toFixed(1)}%`;
  };
  const hero = [
    ["grocery", 101, 68, 3, `Пятёрочка · ${pyat}`, "", "/zone/grocery"],
    ["food", 158, 44, 4, "Кофейня · 7%", "", "/zone/food"],
    ["health", 157, 102, 4, "36,6 · 3%", "", "/zone/health"],
    ["fun", 156, 196, 3.2, "Каро · 20:10", "is-tail-right", "/zone/fun"],
  ];
  const detail = [
    ["grocery", 104, 50, 2, `Перекрёсток · ${countOf("perekrestok")}`, "", "/store/perekrestok"],
    ["grocery", 101, 68, 3, `Пятёрочка · ${pyat}`, "", "/store/pyaterochka"],
    ["grocery", 100, 112, 2, `Магнит · ${countOf("magnit")}`, "", "/store/magnit"],
    ["grocery", 102, 156, 2, `ВкусВилл · ${countOf("vkusvill")}`, "", "/store/vkusvill"],
    ["food", 158, 44, 4, "Кофейня · 7%", "", "/place/surf"],
    ["food", 172, 52, 2, "Додо · 7%", "", "/place/dodo"],
    ["health", 157, 102, 4, "36,6 · 3%", "", "/place/home-pharm"],
    ["fun", 156, 196, 3.2, "Каро · 20:10", "is-tail-right", "/place/route-karo"],
  ];
  const pins = (screen ? detail : hero).filter(([id]) => !pinZone || id === pinZone);
  const labels = pins.map(([id, x, y, z, title, extra = "", go]) => {
    return `<button type="button" class="ov-city-label tap${extra ? ` ${extra}` : ""}" style="${pinAt(x, y, z)}" data-go="${go}"><i style="background:${palette[id].dot}"></i><b>${title}</b></button>`;
  }).join("");
  const defs = `<defs><linearGradient id="ov-light" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#001024" stop-opacity="0.14"/></linearGradient><linearGradient id="ov-shade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#001024" stop-opacity="0.16"/><stop offset="1" stop-color="#fff" stop-opacity="0.12"/></linearGradient></defs>`;
  return `<div class="ov-city${filtering ? " is-filtered" : ""}"><svg viewBox="${view.x0.toFixed(1)} ${view.y0.toFixed(1)} ${view.vw.toFixed(1)} ${view.vh.toFixed(1)}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Мини-город с зонами кэшбэка">${defs}<rect x="${view.x0.toFixed(1)}" y="${view.y0.toFixed(1)}" width="${view.vw.toFixed(1)}" height="${view.vh.toFixed(1)}" fill="#efe8df"/>${ground}${roadSvg.join("")}${body}${hits}</svg>${labels}</div>`;
}

function pointsWord(n) {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return "точка";
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return "точки";
  return "точек";
}

const geoUser = [55.7654, 37.6048];
const geoWork = { name: "Работа", lat: 55.7722, lng: 37.6142 };
const geoHome = { name: "Дом", lat: 55.7578, lng: 37.5996 };
const routeTouches = [
  { id: "atm", name: "Банкомат, Лесная", lat: 55.7708, lng: 37.6082 },
  { id: "terminal", name: "Терминал, Тверская", lat: 55.7672, lng: 37.5988 },
  { id: "card", name: "Оплата картой, Пятёрочка", lat: 55.7664, lng: 37.6002 },
  { id: "qr", name: "QR, Surf Coffee", lat: 55.7732, lng: 37.5962 },
];
const geoPins = [
  { zone: "grocery", name: "Пятёрочка", via: "Пятёрочка", go: "/store/pyaterochka", logo: "pyaterochka", lat: 55.7672, lng: 37.5988, store: "pyaterochka" },
  { zone: "grocery", name: "Магнит", via: "Магнит, Лесная", go: "/store/magnit", logo: "magnit", lat: 55.7708, lng: 37.6082, store: "magnit" },
  { zone: "grocery", name: "Магнит", via: "Магнит, Кудринская", go: "/store/magnit2", logo: "magnit", lat: 55.7634, lng: 37.6012, store: "magnit2" },
  { zone: "grocery", name: "ВкусВилл", via: "ВкусВилл", go: "/store/vkusvill", logo: "vkusvill", lat: 55.7616, lng: 37.5974, store: "vkusvill" },
  { zone: "grocery", name: "Перекрёсток", via: "Перекрёсток", go: "/store/perekrestok", logo: "perekrestok", lat: 55.7608, lng: 37.6104, store: "perekrestok" },
  { zone: "food", name: "Surf Coffee", via: "Surf Coffee", go: "/place/surf", logo: "surf", lat: 55.7732, lng: 37.5962, cash: "Кэшбэк 7%" },
  { zone: "food", name: "Додо", via: "Додо", go: "/place/dodo", logo: "dodo", lat: 55.7648, lng: 37.6128, cash: "Кэшбэк 7%" },
  { zone: "health", name: "36,6", via: "36,6", go: "/place/home-pharm", logo: "366", lat: 55.7688, lng: 37.5948, cash: "Кэшбэк 3%" },
  { zone: "fun", name: "Каро", via: "Каро", go: "/place/route-karo", logo: "karo", lat: 55.7584, lng: 37.6046, cash: "Кэшбэк 5%" },
];

const posterEvent = {
  name: "Каро Фильм",
  ticket: "Каро · 20:10",
  go: "/place/route-karo",
  lat: 55.7584,
  lng: 37.6046,
};
const posterNearbyExtra = [
  { zone: "food", name: "Кофейня", go: "/place/poster-cafe", logo: "surf", lat: 55.7604, lng: 37.6092, cash: "Кэшбэк 7%" },
  { zone: "fun", name: "Карусель", go: "/place/poster-fun", logo: "carousel", ext: "svg", lat: 55.7564, lng: 37.6098, cash: "Кэшбэк 5%" },
];

let realMap = null;

function districtMap() {
  const marks = [
    { id: "grocery", title: "Продукты", cash: "Кэшбэк до 90%", logo: "pyaterochka", x: 30, y: 22, points: "0,0 49,0 52,24 62,34 58,38 42,43 22,48 0,53" },
    { id: "food", title: "Еда", cash: "Кэшбэк 7%", logo: "surf", x: 76, y: 11, points: "49,0 100,0 100,31 80,32 62,34 52,24" },
    { id: "health", title: "Здоровье", cash: "Кэшбэк 3%", logo: "366", x: 70, y: 52, points: "62,34 80,32 100,31 100,64 76,62 52,52 58,38" },
    { id: "fun", title: "Развлечения", cash: "Кэшбэк 5%", logo: "karo", x: 52, y: 90, points: "0,53 22,48 42,43 58,38 52,52 76,62 100,64 100,100 0,100" },
  ];
  const hits = marks.map((mark) => `<polygon class="ov-zone-poly" points="${mark.points}" data-go="/zone/${mark.id}" role="button" tabindex="0" aria-label="Открыть зону ${mark.title}"></polygon>`).join("");
  const pins = marks.map((mark) => `<button type="button" class="ov-pin tap" style="left:${mark.x}%;top:${mark.y}%" data-go="/zone/${mark.id}" aria-label="${mark.title}, ${mark.cash}"><span class="ov-pin-logo"><img src="assets/logos/${mark.logo}.png" alt="" draggable="false"></span><span class="ov-pin-text"><b>${mark.title}</b><small>${mark.cash}</small></span><span class="ov-pin-go" aria-hidden="true"></span></button>`).join("");
  return `<div class="ov-district${state.hidePins ? " is-pins-hidden" : ""}"><img src="assets/iso-city-paths.jpg" alt="Район с зонами кэшбэка"><svg class="ov-zone-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${hits}</svg><div class="ov-street-pins">${pins}</div></div>`;
}

function pinSwitch() {
  return `<button type="button" class="ov-pin-switch tap" data-act="hide-pins" aria-pressed="${state.hidePins}"><span>Скрыть пины</span><i></i></button>`;
}

function routeStart() {
  const touch = routeTouches.find((item) => item.id === state.routeTouch);
  if (touch) return { ...touch, kind: "touch" };
  return { ...geoWork, kind: "work" };
}

function startLabel() {
  const start = routeStart();
  return start.kind === "touch" ? `Старт: ${start.name}` : "Старт: работа";
}

function distPoint(a, b) {
  const lat = (a.lat ?? a[0]) - (b.lat ?? b[0]);
  const lng = (a.lng ?? a[1]) - (b.lng ?? b[1]);
  return Math.hypot(lat, lng);
}

function distToSegment(pin, start, home) {
  const ax = start.lng;
  const ay = start.lat;
  const bx = home.lng;
  const by = home.lat;
  const px = pin.lng;
  const py = pin.lat;
  const dx = bx - ax;
  const dy = by - ay;
  const len = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function buildRoutes(zone) {
  const start = routeStart();
  const pins = geoPins
    .filter((pin) => zone === "all" || pin.zone === zone)
    .filter((pin) => distPoint(pin, start) > 0.00035)
    .slice()
    .sort((a, b) => distToSegment(a, start, geoHome) - distToSegment(b, start, geoHome));
  const routes = [{
    id: "direct",
    title: "Прямой домой",
    stops: [start, geoHome],
  }];
  pins.slice(0, 2).forEach((pin) => {
    routes.push({
      id: pin.go,
      title: `Через ${pin.via || pin.name}`,
      pin,
      stops: [start, pin, geoHome],
    });
  });
  return routes;
}

const streetCache = new Map();
let routeDrawToken = 0;

function pointKey(point) {
  return `${Number(point.lat).toFixed(5)},${Number(point.lng).toFixed(5)}`;
}

async function streetPath(stops) {
  const key = stops.map(pointKey).join("|");
  if (streetCache.has(key)) return streetCache.get(key);
  const path = stops.map((point) => `${point.lng},${point.lat}`).join(";");
  const url = `https://routing.openstreetmap.de/routed-foot/route/v1/foot/${path}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("route");
  const data = await res.json();
  const coords = data.routes?.[0]?.geometry?.coordinates;
  if (!coords || coords.length < 2) throw new Error("route");
  const latlngs = coords.map(([lng, lat]) => [lat, lng]);
  streetCache.set(key, latlngs);
  return latlngs;
}

function nearestStreetPoint(pin, street) {
  let best = street[0];
  let bestDist = Infinity;
  street.forEach((point) => {
    const dist = distPoint(pin, { lat: point[0], lng: point[1] });
    if (dist < bestDist) {
      bestDist = dist;
      best = point;
    }
  });
  return best;
}

function pinSide(pin, street, map) {
  let side = "right";
  if (street && street.length) {
    const near = nearestStreetPoint(pin, street);
    side = pin.lng < near[1] ? "left" : "right";
  }
  if (!map) return side;
  const point = map.latLngToContainerPoint([pin.lat, pin.lng]);
  const room = 148;
  if (side === "left" && point.x < room) return "right";
  if (side === "right" && point.x > map.getSize().x - room) return "left";
  return side;
}

function pinIcon(pin, compact, via, side) {
  const html = `<div class="ov-geo-side is-${side}"><i class="ov-geo-dot"></i>${geoPinHtml(pin, compact, via)}</div>`;
  const width = compact ? 150 : 176;
  const height = compact ? 40 : 48;
  return L.divIcon({
    className: "ov-geo-wrap",
    html,
    iconSize: [width, height],
    iconAnchor: side === "left" ? [width - 6, height / 2] : [6, height / 2],
  });
}

function touchSwitch() {
  const options = [{ id: "", name: "Работа" }, ...routeTouches];
  return `<div class="ov-touch-demo">
    <b>${startLabel()}</b>
    <small>Недавнее касание</small>
    <div class="ov-touch-list">${options.map((item) => `<button type="button" class="tap${(item.id || null) === (state.routeTouch || null) || (!item.id && !state.routeTouch) ? " is-on" : ""}" data-act="route-touch" data-id="${item.id}">${item.name}</button>`).join("")}</div>
  </div>`;
}

function metersBetween(a, b) {
  const lat = (a.lat - b.lat) * 111320;
  const lng = (a.lng - b.lng) * 111320 * Math.cos((a.lat * Math.PI) / 180);
  return Math.hypot(lat, lng);
}

const posterSpot = {
  "/store/perekrestok": { lat: 55.7568, lng: 37.6004 },
  "/store/vkusvill": { lat: 55.7598, lng: 37.5986 },
  "/store/magnit2": { lat: 55.7622, lng: 37.6006 },
  "/store/pyaterochka": { lat: 55.7642, lng: 37.6022 },
  "/place/dodo": { lat: 55.7628, lng: 37.6062 },
  "/place/poster-cafe": { lat: 55.7602, lng: 37.6074 },
  "/place/poster-fun": { lat: 55.7556, lng: 37.6076 },
};

function posterPins(zone) {
  const nearby = [
    ...geoPins.filter((pin) => pin.go !== posterEvent.go && metersBetween(pin, posterEvent) <= 1100),
    ...posterNearbyExtra,
  ].map((pin) => ({ ...pin, ...(posterSpot[pin.go] || {}) }));
  return nearby.filter((pin) => zone === "all" || pin.zone === zone);
}

function isPosterRoute(parts = route().parts) {
  return parts[0] === "poster" || (parts[0] === "scenario" && parts[1] === "poster");
}

function geoPinHtml(pin, compact = false, via = false) {
  const count = pin.store ? countOf(pin.store) : 0;
  const sub = pin.store ? `${count} ${goodsWord(count)}` : pin.cash;
  const subClass = pin.store ? "is-goods" : "";
  const ext = pin.ext || "png";
  return `<button type="button" class="ov-geo-pin tap${compact ? " is-compact" : ""}${via ? " is-via" : ""}" data-go="${pin.go}" aria-label="${pin.name}, ${sub}"><img src="assets/logos/${pin.logo}.${ext}" alt="" draggable="false"><span><b>${pin.name}</b><small class="${subClass}">${sub}</small></span></button>`;
}

function realMapShell(active, routeMode = false, posterMode = false) {
  const filters = [
    { id: "all", title: "Все" },
    { id: "grocery", title: "Продукты" },
    { id: "food", title: "Еда" },
    { id: "health", title: "Здоровье" },
    { id: "fun", title: "Развлечения" },
  ];
  const chips = filters.map((item) => `<button type="button" class="ov-map-chip tap${item.id === active ? " is-on" : ""}" data-act="map-zone" data-zone="${item.id}" aria-pressed="${item.id === active}">${item.title}</button>`).join("");
  const routes = routeMode ? buildRoutes(active) : [];
  const pick = Math.min(state.routePick || 0, Math.max(routes.length - 1, 0));
  const routeUi = routeMode ? `
    <div class="ov-route-status">${startLabel()} → Дом</div>
    <div class="ov-route-picks" role="tablist" aria-label="Маршруты домой">${routes.map((item, index) => `<button type="button" class="ov-route-pick tap${index === pick ? " is-on" : ""}" data-act="route-pick" data-index="${index}">${item.title}</button>`).join("")}</div>` : "";
  const posterUi = posterMode ? `<div class="ov-route-status">${posterEvent.ticket} · места рядом</div>` : "";
  return `<div class="ov-realmap-shell${routeMode ? " is-route" : ""}${posterMode ? " is-poster" : ""}">
    <div id="realmap" class="ov-realmap" data-zone="${active}" data-route="${routeMode ? "1" : "0"}" data-poster="${posterMode ? "1" : "0"}"></div>
    <div class="ov-map-filters" role="tablist" aria-label="Категория на карте">${chips}</div>
    <div class="ov-map-tools">
      <button type="button" class="tap" data-act="map-zoom" data-dir="1" aria-label="Приблизить">+</button>
      <button type="button" class="tap" data-act="map-zoom" data-dir="-1" aria-label="Отдалить">−</button>
      <button type="button" class="tap ov-map-locate" data-act="map-locate" aria-label="Моё местоположение"></button>
    </div>
    ${routeUi}
    ${posterUi}
    <button type="button" class="ov-map-addr tap" data-act="map-addr">Уточнить адрес</button>
  </div>`;
}

function mountRealMap() {
  if (realMap) {
    realMap.remove();
    realMap = null;
  }
  const el = document.getElementById("realmap");
  if (!el || !window.L) return;
  const zone = el.dataset.zone || "all";
  const routeMode = el.dataset.route === "1";
  const posterMode = el.dataset.poster === "1";
  const pins = posterMode ? posterPins(zone) : geoPins.filter((pin) => zone === "all" || pin.zone === zone);
  const routes = routeMode ? buildRoutes(zone) : [];
  const viaIds = new Set(routes.map((item) => item.pin && item.pin.go).filter(Boolean));
  realMap = L.map(el, { zoomControl: false, attributionControl: true }).setView(posterMode ? [posterEvent.lat, posterEvent.lng] : geoUser, 15);
  L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
    maxZoom: 18,
  }).addTo(realMap);
  if (!routeMode && !posterMode) {
    L.circleMarker(geoUser, { radius: 8, color: "#fff", weight: 3, fillColor: "#2f80ed", fillOpacity: 1 }).addTo(realMap);
  }
  const pinMarkers = pins.map((pin) => {
    const icon = routeMode
      ? pinIcon(pin, true, viaIds.has(pin.go), "right")
      : L.divIcon({
        className: "ov-geo-wrap",
        html: geoPinHtml(pin, posterMode),
        iconSize: posterMode ? [132, 40] : [156, 48],
        iconAnchor: posterMode ? [16, 40] : [20, 48],
      });
    return L.marker([pin.lat, pin.lng], { icon, keyboard: false }).addTo(realMap);
  });
  if (routeMode) {
    const start = routeStart();
    const pick = Math.min(state.routePick || 0, routes.length - 1);
    const label = (text, kind) => L.divIcon({
      className: "ov-route-wrap",
      html: `<span class="ov-route-mark is-${kind}">${text}</span>`,
      iconSize: [92, 28],
      iconAnchor: kind === "start" ? [78, 28] : [46, -8],
    });
    L.marker([start.lat, start.lng], { icon: label(start.kind === "touch" ? "Касание" : "Работа", "start"), keyboard: false, zIndexOffset: 1200 }).addTo(realMap);
    L.marker([geoHome.lat, geoHome.lng], { icon: label("Дом", "home"), keyboard: false, zIndexOffset: 1200 }).addTo(realMap);
    const bounds = L.latLngBounds([
      [start.lat, start.lng],
      [geoHome.lat, geoHome.lng],
      ...pins.map((pin) => [pin.lat, pin.lng]),
    ]);
    realMap.fitBounds(bounds, {
      paddingTopLeft: [28, 108],
      paddingBottomRight: [64, 138],
      maxZoom: 15,
    });
    const token = ++routeDrawToken;
    const map = realMap;
    drawStreetRoutes(map, routes, pick, token, pins, pinMarkers, viaIds);
  } else if (posterMode) {
    const eventIcon = L.divIcon({
      className: "ov-route-wrap",
      html: `<button type="button" class="ov-route-mark is-event tap" data-go="${posterEvent.go}">${posterEvent.ticket}</button>`,
      iconSize: [124, 28],
      iconAnchor: [62, 32],
    });
    L.marker([posterEvent.lat, posterEvent.lng], { icon: eventIcon, keyboard: false, zIndexOffset: 1200 }).addTo(realMap);
    const bounds = L.latLngBounds([
      [posterEvent.lat, posterEvent.lng],
      ...pins.map((pin) => [pin.lat, pin.lng]),
    ]);
    realMap.fitBounds(bounds, {
      paddingTopLeft: [36, 108],
      paddingBottomRight: [78, 88],
      maxZoom: 15,
    });
  } else if (pins.length) {
    const bounds = L.latLngBounds([geoUser, ...pins.map((pin) => [pin.lat, pin.lng])]);
    realMap.fitBounds(bounds.pad(0.42), { maxZoom: 15 });
  }
  setTimeout(() => realMap && realMap.invalidateSize(), 60);
}

async function drawStreetRoutes(map, routes, pick, token, pins, pinMarkers, viaIds) {
  try {
    await Promise.all(routes.map(async (item) => {
      item.street = await streetPath(item.stops);
    }));
  } catch {
    if (token === routeDrawToken && realMap === map) toast("Не удалось проложить маршрут по улицам");
    return;
  }
  if (token !== routeDrawToken || realMap !== map) return;
  const selected = routes[pick] && routes[pick].street;
  const streetPoints = routes.flatMap((item) => item.street || []);
  if (streetPoints.length) {
    map.fitBounds(L.latLngBounds(streetPoints), {
      paddingTopLeft: [92, 108],
      paddingBottomRight: [92, 138],
      maxZoom: 15,
    });
  }
  pins.forEach((pin, index) => {
    pinMarkers[index].setIcon(pinIcon(pin, true, viaIds.has(pin.go), pinSide(pin, selected, map)));
  });
  routes.forEach((item, index) => {
    if (index === pick || !item.street) return;
    L.polyline(item.street, { color: "#fff", weight: 7, opacity: 0.95, interactive: false }).addTo(map);
    L.polyline(item.street, { color: "#5c6370", weight: 3, opacity: 0.9, dashArray: "7 8", interactive: false }).addTo(map);
  });
  if (selected) {
    L.polyline(selected, { color: "#fff", weight: 10, opacity: 0.98, interactive: false }).addTo(map);
    L.polyline(selected, { color: "#1c1c1c", weight: 5, opacity: 0.96, interactive: false }).addTo(map);
  }
}

function streetMap(active) {
  const pins = [
    { zone: "grocery", name: "Пятёрочка", go: "/store/pyaterochka", logo: "pyaterochka", cash: "Кэшбэк до 30%", x: 28, y: 28 },
    { zone: "grocery", name: "ВкусВилл", go: "/store/vkusvill", logo: "vkusvill", cash: "Кэшбэк до 90%", x: 68, y: 24 },
    { zone: "grocery", name: "Магнит", go: "/store/magnit", logo: "magnit", cash: "Кэшбэк до 50%", x: 72, y: 54 },
    { zone: "grocery", name: "Перекрёсток", go: "/store/perekrestok", logo: "perekrestok", cash: "Кэшбэк до 5 000 ₽", x: 34, y: 70 },
    { zone: "food", name: "Surf Coffee", go: "/place/surf", logo: "surf", cash: "Кэшбэк 7%", x: 62, y: 32 },
    { zone: "food", name: "Додо", go: "/place/dodo", logo: "dodo", cash: "Кэшбэк 7%", x: 36, y: 64 },
    { zone: "health", name: "36,6", go: "/place/home-pharm", logo: "366", cash: "Кэшбэк 3%", x: 50, y: 48 },
    { zone: "fun", name: "Каро", go: "/place/route-karo", logo: "karo", cash: "Кэшбэк 5%", x: 50, y: 52 },
  ].filter((pin) => active === "all" || pin.zone === active);
  const buttons = pins.map((pin) => `<button type="button" class="ov-pin tap" style="left:${pin.x}%;top:${pin.y}%" data-go="${pin.go}" aria-label="${pin.name}, ${pin.cash}"><span class="ov-pin-logo"><img src="assets/logos/${pin.logo}.png" alt="" draggable="false"></span><span class="ov-pin-text"><b>${pin.name}</b><small>${pin.cash}</small></span></button>`).join("");
  return `<div class="ov-street"><img src="assets/iso-city-map.jpg" alt="Карта магазинов рядом"><div class="ov-street-pins">${buttons}</div></div>`;
}

function zonePoints(id) {
  const ids = id === "all" ? zones.map((z) => z.id) : [id];
  const rows = [];
  ids.forEach((zid) => {
    stores.filter((s) => s.zone === zid).forEach((s) => {
      rows.push({ go: `/store/${s.id}`, logoId: s.id, title: s.name, sub: `${s.dist} ${s.from} · ${s.addr}` });
    });
    places.filter((p) => p.zone === zid && !rows.some((r) => r.title === p.name)).forEach((p) => {
      rows.push({ go: `/place/${p.id}`, logoId: p.store, title: p.name, sub: `${p.meta} · ${p.sub}` });
    });
  });
  return rows;
}

function offlineFeed() {
  const fav = favStores();
  const shop = activeStore();
  const goods = products.filter((p) => p.store === shop.id);
  const actions = [
    ["/zone/grocery", "food", "#fff1e5", "Я в магазине"],
    ["/route/home", "location", "#e7f0ff", "Еду домой"],
    ["/poster", "gift", "#f3e8ff", "У афиши"],
    ["/scenario/event", "edit", "#eef1f6", "Событие"],
  ];
  return `
    <div class="ov-block ov-district-block">
      ${districtMap()}
      <button type="button" class="tap btn btn-l btn-primary" data-go="/zone/all">Открыть карту</button>
    </div>
    <section class="card ov-shelf" data-go="/store/${shop.id}">
      ${shelfSwitch(fav, shop)}
      <div class="hscroll">${goods.map(productCard).join("")}</div>
      <div class="ov-shelf-more"><button type="button" class="tap btn btn-l btn-primary" data-go="/store/${shop.id}">Ещё выгода в магазине</button></div>
    </section>
    <div class="hscroll ov-quick">${actions.map(([go, icon, fill, label]) => `<button type="button" class="ov-tile tap" data-go="${go}"><span class="ov-tile-ico" style="background:${fill}">${ico(icon, 32)}</span><span>${label}</span></button>`).join("")}</div>
    <div class="ov-pad">
      <button type="button" class="ov-plan tap" data-go="/plan">
        <span><b>Спланировать поход за выгодой</b><small>${state.routeSaved ? "Маршрут сохранён · до 340 ₽" : "3 точки · до 340 ₽ кэшбэка"}</small></span>
        ${chev()}
      </button>
    </div>
    ${savedEventCards()}
    <section class="card ov-shops">
      <div class="card-header">
        <div class="card-header-text"><h2 class="card-title">Рекомендуем магазины с товарами</h2></div>
      </div>
      <div class="hscroll">${stores.map((s) => {
      const on = state.favs.includes(s.id);
      return `<div class="ov-store" data-go="/store/${s.id}">
        <button type="button" class="ov-heart ov-iconbtn tap" data-act="fav" data-id="${s.id}" aria-pressed="${on}" aria-label="В избранное">${heartIcon(on)}</button>
        <div class="ov-store-top">${logo(s.id)}<span><b>${s.name}</b><small>${s.addr}</small></span></div>
        <div class="ov-meta">${countOf(s.id)} товаров с кэшбэком</div>
        <div class="ov-dist">${s.dist} ${s.from}</div>
      </div>`;
    }).join("")}</div>
    </section>
    <section class="card ov-places">
      <div class="card-header">
        <div class="card-header-text"><h2 class="card-title">Места с выгодой</h2><p class="card-subtitle">От дома, работы и по пути</p></div>
      </div>
      <div class="hscroll">${places.map((p) => `<button type="button" class="ov-place tap" data-go="/place/${p.id}">
        <span class="ov-place-top">${p.store ? logo(p.store) : `<span class="ov-iconbtn">${ico("location", 20)}</span>`}<span><b>${p.name}</b><small>${p.sub}</small></span></span>
        <span class="ov-dist">${p.meta}</span>
      </button>`).join("")}</div>
    </section>`;
}

function pinnedBlock() {
  if (!state.pinned && !state.pinActions) return "";
  const shelf = state.pinned ? `<section class="card"><div class="card-header"><div class="card-header-text"><h2 class="card-title">Закреплено</h2><p class="card-subtitle">${favStores().map((s) => s.name).join(", ")}</p></div></div><div class="hscroll">${shelfProducts().slice(0, 8).map(productCard).join("")}</div></section>` : "";
  const actions = state.pinActions ? `<div class="nav-actions" style="margin:0 auto">
    <button type="button" class="tap nav-action" data-go="/scenario/instore"><span class="nav-action-icon">${ico("food", 28)}</span><span class="nav-action-label">В магазине</span></button>
    <button type="button" class="tap nav-action" data-go="/scenario/home"><span class="nav-action-icon">${ico("location", 28)}</span><span class="nav-action-label">Домой</span></button>
    <button type="button" class="tap nav-action" data-go="/poster"><span class="nav-action-icon">${ico("gift", 28)}</span><span class="nav-action-label">Афиша</span></button>
    <button type="button" class="tap nav-action" data-go="/scenario/event"><span class="nav-action-icon">${ico("edit", 28)}</span><span class="nav-action-label">Событие</span></button>
  </div>` : "";
  return shelf + actions;
}

function showBank() {
  stage.innerHTML = snaps.bank;
  bar.innerHTML = snaps.bankBar;
}

function showCashback() {
  cashbackBar();
  if (state.mode === "offline") {
    stage.innerHTML = page(offlineFeed());
    return;
  }
  stage.innerHTML = snaps.main;
  const inner = stage.querySelector(".main-inner");
  const extra = pinnedBlock();
  if (inner && extra) inner.insertAdjacentHTML("afterbegin", extra);
}

function showSub(title, inner, pageClass = "") {
  bar.innerHTML = simpleBar(title);
  stage.innerHTML = page(inner, pageClass);
}

function chips(list, key) {
  return `<div class="ov-chips">${list.map((item) => `<button type="button" class="tap chip chip-m${state.draft[key] === item.id ? " is-active" : ""}" data-act="draft" data-key="${key}" data-val="${item.id}"><span class="chip-text">${item.label}</span></button>`).join("")}</div>`;
}

function bagChips(list, bag, key) {
  return `<div class="ov-chips">${list.map((item) => `<button type="button" class="tap chip chip-m${state[bag][key] === item.id ? " is-active" : ""}" data-act="bag" data-bag="${bag}" data-key="${key}" data-val="${item.id}"><span class="chip-text">${item.label}</span></button>`).join("")}</div>`;
}

function placeOf(list, id) {
  return list.find((item) => item.id === id) || list[0];
}

function savedEventCards() {
  const cards = [];
  if (state.reminder) {
    const place = placeOf(reminderPlaces, state.reminder.place);
    cards.push(`<div class="ov-pad"><button type="button" class="cell tap card" data-go="/reminder" style="border-radius:24px;box-shadow:var(--shadow-card)">
      <span class="ov-iconbtn">${ico("edit", 18)}</span>
      <span class="cell-text"><span class="cell-title">Напоминалка · ${labelOf(whens, state.reminder.when)}</span><span class="cell-sub">${place.label} · один раз</span></span>
      ${chev()}
    </button></div>`);
  }
  if (state.repeat) {
    const kind = placeOf(repeatKinds, state.repeat.kind);
    cards.push(`<div class="ov-pad"><button type="button" class="cell tap card" data-go="/repeat" style="border-radius:24px;box-shadow:var(--shadow-card)">
      <span class="ov-iconbtn">${ico("edit", 18)}</span>
      <span class="cell-text"><span class="cell-title">${labelOf(cadences, state.repeat.cadence)}</span><span class="cell-sub">${kind.label} · повторяется</span></span>
      ${chev()}
    </button></div>`);
  }
  return cards.join("");
}

function subView(parts) {
  const [a, b] = parts;
  if (a === "zone") {
    const active = b === "all" || zones.some((z) => z.id === b) ? b : null;
    if (!active) return missing();
    bar.innerHTML = pickBar();
    stage.innerHTML = page(realMapShell(active), "is-map is-realmap");
    return;
  }
  if (a === "route") {
    const active = ["all", "grocery", "food", "health", "fun"].includes(state.routeZone) ? state.routeZone : "all";
    bar.innerHTML = `<header class="appbar is-solid is-pick"><div class="appbar-controls">
      <div class="appbar-left"><button type="button" class="tap appbar-btn glass" aria-label="Назад" data-kind="back"><span class="ico is-inline" style="height:24px;width:24px"><img src="assets/inline/10.svg" alt="" draggable="false"></span></button><span class="ov-kicker">Еду домой</span></div>
      <div class="appbar-center"></div>
      <div class="appbar-right"></div>
    </div></header>`;
    stage.innerHTML = page(realMapShell(active, true), "is-map is-realmap");
    return;
  }
  if (a === "poster" || (a === "scenario" && b === "poster")) {
    const active = ["all", "grocery", "food", "health", "fun"].includes(state.posterZone) ? state.posterZone : "all";
    bar.innerHTML = `<header class="appbar is-solid is-pick"><div class="appbar-controls">
      <div class="appbar-left"><button type="button" class="tap appbar-btn glass" aria-label="Назад" data-kind="back"><span class="ico is-inline" style="height:24px;width:24px"><img src="assets/inline/10.svg" alt="" draggable="false"></span></button><span class="ov-kicker">У афиши</span></div>
      <div class="appbar-center"></div>
      <div class="appbar-right"></div>
    </div></header>`;
    stage.innerHTML = page(realMapShell(active, false, true), "is-map is-realmap");
    return;
  }
  if (a === "store") {
    const s = storeBy(b);
    if (!s) return missing();
    const list = products.filter((p) => p.store === s.id);
    const on = state.favs.includes(s.id);
    showSub("Точка с карты", `
      <div class="ov-block ov-point">
        <div>
          <h2>${s.name}</h2>
          <p>Адрес: ${s.addr} · ${s.dist} ${s.from} · ${s.until}</p>
        </div>
        <button type="button" class="ov-iconbtn tap" data-act="fav" data-id="${s.id}" aria-pressed="${on}" aria-label="В избранное">${heartIcon(on)}</button>
      </div>
      <section class="card">
        <div class="card-header ov-shelf-head">
          <div class="card-header-text"><h2 class="card-title">В этом магазине вам доступны товары с кэшбэком</h2></div>
          <span class="ov-all">Все</span>
        </div>
        <div class="hscroll">${list.map(productCard).join("")}</div>
      </section>
      <section class="card ov-offer">
        <h3>Дополнительный кэшбэк</h3>
        <b>+10% при покупке от 2 000 ₽, не больше 300 ₽</b>
        <p>С чека в этой точке. Складывается с товарным кэшбэком, если он есть.</p>
        <div class="ov-pills"><span>от 2 000 ₽</span><span>макс. 300 ₽</span></div>
      </section>
      <section class="card ov-offer">
        <div class="ov-credit">
          <span class="ov-badge">+2%</span>
          <div>
            <b>Купи по кредитке и получи +2% кэшбэка</b>
            <p>По карте Т-Банка в этой точке. Складывается с товарным кэшбэком.</p>
          </div>
        </div>
      </section>
    `);
    return;
  }
  if (a === "place") {
    const p = byId(places, b);
    if (!p) return missing();
    const z = byId(zones, p.zone);
    showSub(p.name, `
      <div class="ov-hero"></div>
      <div class="ov-block"><h2 class="card-title">${p.name}</h2><p class="card-subtitle" style="margin-top:8px">${p.sub}. Точка в зоне «${z ? z.title : ""}».</p></div>
      <div class="ov-pad">${p.store ? `<button type="button" class="tap btn btn-l btn-primary" data-go="/store/${p.store}">Товары в магазине</button>` : `<button type="button" class="tap btn btn-l btn-primary" data-go="/zone/${p.zone}">Показать зону на карте</button>`}</div>
    `);
    return;
  }
  if (a === "product") {
    const p = byId(products, b);
    if (!p) return missing();
    const s = storeBy(p.store);
    showSub("Товар", `
      <div class="pcard" style="width:auto;margin:0 16px">        <div class="pcard-tile" style="height:220px"><img class="pcard-image" src="${p.img}" alt=""><span class="pcard-pill ov-pill">${p.cb}</span></div>
        <div class="pcard-caption"><div class="pcard-name" style="-webkit-line-clamp:3">${p.name}</div><div class="pcard-pay">Кэшбэк ${p.cb} · ${s.name}</div></div>
      </div>
      <button type="button" class="cell tap" data-go="/store/${s.id}"><span class="cell-text"><span class="cell-title">Где забрать</span><span class="cell-sub">${s.addr} · ${s.dist} ${s.from}</span></span>${chev()}</button>
      <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-go="/store/${s.id}">Все товары магазина</button></div>
    `);
    return;
  }
  if (a === "plan") {
    const stops = [
      ["/store/pyaterochka", "Пятёрочка у дома", "180 м · 3 товара с кэшбэком", "до 180 ₽"],
      ["/place/home-pharm", "Аптека 36,6", "260 м · 3% на чек", "до 90 ₽"],
      ["/zone/food", "Surf Coffee", "420 м · 7% в зале", "до 70 ₽"],
    ];
    showSub("Поход за выгодой", `
      <div class="ov-block"><h2 class="card-title">Маршрут на сегодня</h2><p class="card-subtitle" style="margin-top:8px">Точки, где кэшбэк совпал с обычными покупками. Около 25 минут пешком.</p></div>
      ${stops.map((s, i) => `<div class="ov-stop"><div><span class="ov-num">${i + 1}</span>${i < stops.length - 1 ? `<div class="ov-line"></div>` : ""}</div>
        <button type="button" class="cell tap" data-go="${s[0]}" style="padding-left:0"><span class="cell-text"><span class="cell-title">${s[1]}</span><span class="cell-sub">${s[2]} · ${s[3]}</span></span>${chev()}</button>
      </div>`).join("")}
      <div class="ov-total"><span>Кэшбэк по маршруту</span><b>до 340 ₽</b></div>
      <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-act="save-route">${state.routeSaved ? "Маршрут сохранён" : "Сохранить маршрут"}</button></div>
    `);
    return;
  }
  if (a === "scenario" || a === "event") {
    const id = a === "event" ? "event" : b;
    if (id === "instore") {
      const list = products.filter((p) => p.store === "pyaterochka").slice(0, 4);
      showSub("Я в магазине", `
        <div class="ov-block"><p class="card-subtitle">Вы здесь · 40 м</p><h2 class="card-title" style="margin-top:6px">Пятёрочка, Тверская 12</h2><p class="card-subtitle" style="margin-top:8px">Кэшбэк 5% на товары ниже. Можно добавить категорию на дебетовую и кредитную на сегодня.</p></div>
        ${list.map((p) => `<button type="button" class="cell tap" data-go="/product/${p.id}">${logo("pyaterochka")}<span class="cell-text"><span class="cell-title">${p.name}</span><span class="cell-sub">Кэшбэк ${p.cb}</span></span><span class="pcard-pill">${p.cb}</span></button>`).join("")}
        <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-act="add-cards">Добавить в дебетовую и кредитную</button></div>
      `);
      return;
    }
    if (id === "home") {
      showSub("Еду домой", `
        <div class="ov-block"><h2 class="card-title">По пути, 18 минут</h2><p class="card-subtitle" style="margin-top:8px">Точки с кэшбэком, которые попадают в обычный маршрут домой.</p></div>
        <button type="button" class="cell tap" data-go="/store/vkusvill">${logo("vkusvill")}<span class="cell-text"><span class="cell-title">ВкусВилл</span><span class="cell-sub">900 м по пути · ${countOf("vkusvill")} товаров</span></span>${chev()}</button>
        <button type="button" class="cell tap" data-go="/store/pyaterochka">${logo("pyaterochka")}<span class="cell-text"><span class="cell-title">Пятёрочка</span><span class="cell-sub">у дома · ${countOf("pyaterochka")} товаров</span></span>${chev()}</button>
        <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-go="/plan">Собрать в один поход</button></div>
      `);
      return;
    }
    showSub("Событие", `
      <div class="ov-block"><h2 class="card-title">Что запомнить</h2><p class="card-subtitle" style="margin-top:8px">Напоминалка сработает один раз. Повторяющееся событие будет приходить снова.</p></div>
      <button type="button" class="cell tap" data-go="/reminder"><span class="cell-text"><span class="cell-title">Напоминалка</span><span class="cell-sub">Один раз: время, место и кэшбэк</span></span>${chev()}</button>
      <button type="button" class="cell tap" data-go="/repeat"><span class="cell-text"><span class="cell-title">Повторяющееся событие</span><span class="cell-sub">Каждую субботу, раз в неделю или по будням</span></span>${chev()}</button>
    `);
    return;
  }
  if (a === "reminder") {
    if (state.reminder && b !== "edit") {
      const place = placeOf(reminderPlaces, state.reminder.place);
      showSub("Напоминалка", `
        <div class="ov-block"><h2 class="card-title">${labelOf(whens, state.reminder.when)}</h2><p class="card-subtitle" style="margin-top:8px">Напомним один раз. ${state.reminder.push ? "Пуш включён." : "Пуш выключен."}</p></div>
        <button type="button" class="cell tap" data-go="${place.go}"><span class="cell-text"><span class="cell-title">${place.label}</span><span class="cell-sub">${place.sub}</span></span>${chev()}</button>
        <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-go="${place.go}">Открыть место</button></div>
        <button type="button" class="cell tap" data-go="/reminder/edit"><span class="cell-text"><span class="cell-title">Изменить</span><span class="cell-sub">Время, место или пуш</span></span>${chev()}</button>
      `);
      return;
    }
    showSub("Напоминалка", `
      <div class="ov-block"><h2 class="card-title">Один раз</h2><p class="card-subtitle" style="margin-top:8px">Выберите время и место. Напомним про кэшбэк и больше не повторим.</p></div>
      <div class="ov-field">Когда</div>${bagChips(whens, "reminderDraft", "when")}
      <div class="ov-field">Куда</div>${bagChips(reminderPlaces, "reminderDraft", "place")}
      <button type="button" class="ov-check tap${state.reminderDraft.push ? " on" : ""}" data-act="bag-push" data-bag="reminderDraft"><i>${state.reminderDraft.push ? "✓" : ""}</i><span>Напомнить пушем</span></button>
      <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-act="save-reminder">Поставить напоминание</button></div>
    `);
    return;
  }
  if (a === "repeat") {
    const cadence = placeOf(cadences, (state.repeat && b !== "edit" ? state.repeat.cadence : state.repeatDraft.cadence));
    if (state.repeat && b !== "edit") {
      const kind = placeOf(repeatKinds, state.repeat.kind);
      showSub("Повторяющееся событие", `
        <div class="ov-block"><h2 class="card-title">${cadence.label}</h2><p class="card-subtitle" style="margin-top:8px">${kind.label}. ${state.repeat.push ? "Пуш будет приходить снова." : "Пуш выключен."}</p></div>
        <div class="ov-block"><p class="card-subtitle">Ближайшие даты</p></div>
        ${cadence.next.map((day) => `<div class="cell"><span class="cell-text"><span class="cell-title">${day}</span><span class="cell-sub">${kind.label}</span></span></div>`).join("")}
        <button type="button" class="cell tap" data-go="${kind.go}"><span class="cell-text"><span class="cell-title">${kind.label}</span><span class="cell-sub">${kind.sub}</span></span>${chev()}</button>
        <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-go="${kind.go}">Открыть места</button></div>
        <button type="button" class="cell tap" data-go="/repeat/edit"><span class="cell-text"><span class="cell-title">Изменить</span><span class="cell-sub">Расписание, место или пуш</span></span>${chev()}</button>
      `);
      return;
    }
    showSub("Повторяющееся событие", `
      <div class="ov-block"><h2 class="card-title">Снова и снова</h2><p class="card-subtitle" style="margin-top:8px">Одно и то же напоминание будет приходить по расписанию.</p></div>
      <div class="ov-field">Как часто</div>${bagChips(cadences, "repeatDraft", "cadence")}
      <div class="ov-field">Что повторяется</div>${bagChips(repeatKinds, "repeatDraft", "kind")}
      <div class="ov-note"><b>Ближайшие даты</b>${cadence.next.join(" · ")}</div>
      <button type="button" class="ov-check tap${state.repeatDraft.push ? " on" : ""}" data-act="bag-push" data-bag="repeatDraft"><i>${state.repeatDraft.push ? "✓" : ""}</i><span>Напомнить пушем</span></button>
      <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-act="save-repeat">Сохранить повтор</button></div>
    `);
    return;
  }
  if (a === "search") {
    const q = state.query.trim().toLowerCase();
    const match = (s) => !q || s.toLowerCase().includes(q);
    const rows = [
      ...stores.filter((s) => match(s.name)).map((s) => `<button type="button" class="cell tap" data-go="/store/${s.id}">${logo(s.id)}<span class="cell-text"><span class="cell-title">${s.name}</span><span class="cell-sub">${s.dist} ${s.from}</span></span></button>`),
      ...places.filter((p) => match(p.name)).map((p) => `<button type="button" class="cell tap" data-go="/place/${p.id}">${p.store ? logo(p.store) : ""}<span class="cell-text"><span class="cell-title">${p.name}</span><span class="cell-sub">${p.meta}</span></span></button>`),
      ...products.filter((p) => match(p.name)).map((p) => `<button type="button" class="cell tap" data-go="/product/${p.id}"><span class="cell-text"><span class="cell-title">${p.name}</span><span class="cell-sub">${p.cb} · ${storeBy(p.store).name}</span></span></button>`),
      ...zones.filter((z) => match(z.title) || match(z.place)).map((z) => `<button type="button" class="cell tap" data-go="/zone/${z.id}"><span class="cell-text"><span class="cell-title">${z.title}</span><span class="cell-sub">${z.place} · ${z.dist}</span></span></button>`),
    ];
    showSub("Поиск", `
      <div class="ov-pad"><input class="ov-search" placeholder="Магазин, товар, зона" value="${state.query.replace(/"/g, "&quot;")}" aria-label="Поиск"></div>
      ${rows.length ? rows.join("") : `<div class="ov-block"><p class="card-subtitle">Ничего не нашлось</p></div>`}
    `);
    return;
  }
  missing();
}

function missing() {
  showSub("Экран", `<div class="ov-block"><p class="card-subtitle">Этого экрана нет в прототипе</p></div>`);
}

function syncDemoTools() {
  const tools = document.getElementById("demo-tools");
  if (!tools) return;
  const { parts } = route();
  const offline = parts[0] === "kb" && state.mode === "offline";
  const onRoute = parts[0] === "route";
  const on = offline || onRoute;
  tools.hidden = !on;
  tools.classList.toggle("is-on", on);
  document.body.classList.toggle("is-demo-city", on);
  tools.innerHTML = on ? `${offline ? pinSwitch() : ""}${onRoute ? touchSwitch() : ""}` : "";
}

function paint(opts = {}) {
  const prev = stage.querySelector(".page");
  const y = prev ? prev.scrollTop : 0;
  const { parts, q } = route();
  if (!parts.length) {
    showBank();
  } else if (parts[0] === "kb") {
    const mode = q.get("mode");
    if (mode === "online" || mode === "offline") state.mode = mode;
    if (!snaps.main) {
      stage.innerHTML = `<main class="page is-front"></main>`;
      bar.innerHTML = "";
      syncDemoTools();
      return;
    }
    showCashback();
  } else {
    subView(parts);
  }
  if (opts.keep) {
    const next = stage.querySelector(".page");
    if (next) next.scrollTop = y;
  }
  if (!opts.keep && parts[0] === "search") stage.querySelector(".ov-search")?.focus();
  if (parts[0] === "zone" || parts[0] === "route" || isPosterRoute(parts)) mountRealMap();
  else if (realMap) {
    realMap.remove();
    realMap = null;
  }
  stage.querySelector(".ov-switch-btn.is-on")?.scrollIntoView({ inline: "nearest", block: "nearest" });
  syncDemoTools();
}

function toggleFav(id) {
  const i = state.favs.indexOf(id);
  const store = storeBy(id);
  if (!store) return;
  if (i >= 0) state.favs.splice(i, 1);
  else {
    state.favs.push(id);
    state.shelf = id;
  }
  if (!state.favs.includes(state.shelf)) state.shelf = state.favs[0] || "pyaterochka";
  persist();
  toast(i >= 0 ? `${store.name} убрали из отслеживаемых` : `${store.name}: следим за подборкой`);
  paint({ keep: true });
}

function onClick(e) {
  const modeBtn = e.target.closest("[data-act='mode']");
  if (modeBtn) {
    state.mode = modeBtn.dataset.mode;
    persist();
    const next = `#/kb?mode=${state.mode}`;
    if (location.hash !== next) history.replaceState(null, "", next);
    paint();
    return;
  }
  const backBtn = e.target.closest("[data-kind='back']");
  if (backBtn) {
    if (!route().parts.length) return;
    back();
    return;
  }
  const actEl = e.target.closest("[data-act]");
  if (actEl) {
    const act = actEl.dataset.act;
    if (act === "fav") { toggleFav(actEl.dataset.id); return; }
    if (act === "shelf") {
      state.shelf = actEl.dataset.id;
      persist();
      paint({ keep: true });
      return;
    }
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
    if (act === "map-zoom" && realMap) {
      realMap.setZoom(realMap.getZoom() + Number(actEl.dataset.dir || 0));
      return;
    }
    if (act === "map-locate" && realMap) {
      const start = route().parts[0] === "route" ? routeStart() : null;
      const focus = start || (isPosterRoute() ? posterEvent : null);
      realMap.setView(focus ? [focus.lat, focus.lng] : geoUser, 15);
      return;
    }
    if (act === "route-touch") {
      state.routeTouch = actEl.dataset.id || null;
      state.routePick = 0;
      persist();
      paint();
      return;
    }
    if (act === "route-pick") {
      state.routePick = Number(actEl.dataset.index || 0);
      persist();
      paint();
      return;
    }
    if (act === "map-addr") {
      toast("Адрес можно уточнить на карте");
      return;
    }
    if (act === "hide-pins") {
      state.hidePins = !state.hidePins;
      persist();
      paint({ keep: true });
      return;
    }
    if (act === "map-zone") {
      if (route().parts[0] === "route") {
        state.routeZone = actEl.dataset.zone;
        state.routePick = 0;
        persist();
        paint();
        return;
      }
      if (isPosterRoute()) {
        state.posterZone = actEl.dataset.zone;
        persist();
        paint();
        return;
      }
      const next = `#/zone/${actEl.dataset.zone}`;
      if (location.hash !== next) history.replaceState(null, "", next);
      paint();
      return;
    }
    if (act === "filter") {
      const next = `#/zone/${actEl.dataset.zone}`;
      if (location.hash !== next) history.replaceState(null, "", next);
      paint({ keep: true });
      return;
    }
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
    if (act === "bag") {
      const bag = state[actEl.dataset.bag];
      if (!bag) return;
      bag[actEl.dataset.key] = actEl.dataset.val;
      persist();
      paint({ keep: true });
      return;
    }
    if (act === "bag-push") {
      const bag = state[actEl.dataset.bag];
      if (!bag) return;
      bag.push = !bag.push;
      persist();
      paint({ keep: true });
      return;
    }
    if (act === "save-reminder") {
      state.reminder = { ...state.reminderDraft };
      state.mode = "offline";
      persist();
      toast("Напоминалка поставлена");
      location.hash = "/kb?mode=offline";
      return;
    }
    if (act === "save-repeat") {
      state.repeat = { ...state.repeatDraft };
      state.mode = "offline";
      persist();
      toast("Повтор сохранён");
      location.hash = "/kb?mode=offline";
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
  if (e.target.closest(".bank-tile-cashback")) {
    open("/kb?mode=online");
    return;
  }
  const search = e.target.closest("[aria-label='Поиск выгоды']");
  if (search && !search.hidden && route().parts[0] !== "search") {
    open("/search");
    return;
  }
  if (e.target.closest(".bank-tile, .bank-action, .bank-notify, .bank-gift, .bank-avatar")) {
    toast("Недоступно в прототипе");
    return;
  }
  const go = e.target.closest("[data-go]");
  if (go) open(go.dataset.go);
}

function onInput(e) {
  if (!e.target.classList.contains("ov-search")) return;
  state.query = e.target.value;
  const start = e.target.selectionStart;
  paint({ keep: true });
  const input = stage.querySelector(".ov-search");
  if (input) {
    input.focus();
    input.setSelectionRange(start, start);
  }
}

document.getElementById("app").addEventListener("click", onClick);
document.getElementById("demo-tools").addEventListener("click", onClick);
document.getElementById("app").addEventListener("input", onInput);
window.addEventListener("hashchange", () => paint());

Promise.all([
  fetch("snapshots/bank.html").then((r) => r.text()),
  fetch("snapshots/bank-bar.html").then((r) => r.text()),
  fetch("snapshots/main.html").then((r) => r.text()),
  fetch("snapshots/main-bar.html").then((r) => r.text()),
]).then(([bank, bankBar, main, mainBar]) => {
  snaps.bank = bank;
  snaps.bankBar = bankBar;
  snaps.main = main;
  snaps.mainBar = mainBar;
  paint();
}).catch(() => {
  stage.innerHTML = `<main class="page is-front"><p style="padding:24px">Не удалось загрузить экраны</p></main>`;
});
