const KEY = "offline-vygoda";
const ICON = "https://shvedart.ru/kb-new-people/assets/icons/";

const logos = {
  pyaterochka: "https://shvedart.ru/kb-new-people/assets/img/gorod/pyaterochka.png",
  magnit: "https://bms-logo-prod.tbank-online.com/general_logo/magnit.png",
  vkusvill: "https://bms-logo-prod.tbank-online.com/general_logo/vkusvill.png",
  perekrestok: "https://bms-logo-prod.tbank-online.com/general_logo/perekrestok.png",
  samokat: "https://shvedart.ru/kb-new-people/assets/img/gorod/samokat.png",
};

const zones = [
  { id: "grocery", title: "Продукты", cls: "is-grocery", dist: "180 м", place: "Пятёрочка", geo: "У дома · самый вероятный сейчас", note: "Кэшбэк 5% до 22:00", store: "pyaterochka" },
  { id: "food", title: "Еда / бар", cls: "is-food", dist: "420 м", place: "Surf Coffee", geo: "По пути, если едете домой", note: "7% в зале до 23:00", store: null },
  { id: "health", title: "Аптеки", cls: "is-health", dist: "260 м", place: "36,6", geo: "Рядом с домом", note: "3% на весь чек", store: null },
  { id: "fun", title: "Развлечения", cls: "is-fun", dist: "1,1 км", place: "Каро Фильм", geo: "Афиша на сегодня", note: "Сеанс 20:10 · кэшбэк 5%", store: null },
];

const stores = [
  { id: "pyaterochka", name: "Пятёрочка", dist: "180 м", from: "от дома", zone: "grocery", addr: "Тверская, 12" },
  { id: "magnit", name: "Магнит", dist: "640 м", from: "от дома", zone: "grocery", addr: "Лесная, 5" },
  { id: "vkusvill", name: "ВкусВилл", dist: "900 м", from: "по пути", zone: "grocery", addr: "Большая Никитская, 19" },
  { id: "perekrestok", name: "Перекрёсток", dist: "1,2 км", from: "от работы", zone: "grocery", addr: "Пресненская наб., 2" },
];

const products = [
  { id: "tasty", store: "pyaterochka", name: "Дрип-пакеты Tasty Coffee", cb: "5%", img: "https://ms-static-images.t-static.ru/partner-image780-607cd69f6d08427a8a022926376957dd.png" },
  { id: "carte", store: "pyaterochka", name: "Кофе Carte Noire", cb: "30%", img: "https://ms-static-images.t-static.ru/partner-image780-a5820ff4c10d430992bc3fad4c7e2c07.png" },
  { id: "hochland", store: "pyaterochka", name: "Hochland «Для кулинарии»", cb: "30%", img: "https://ms-static-images.t-static.ru/partner-image780-7e6338cda6c546d99c8f366552408eea.png" },
  { id: "gold", store: "magnit", name: "GOLD в Чижике", cb: "до 50%", img: "https://ms-static-images.t-static.ru/partner-image780-901d10c75b0545198f10f40a196ea210.png" },
  { id: "bruto", store: "magnit", name: "Bruto", cb: "до 35%", img: "https://ms-static-images.t-static.ru/partner-image780-78ccb7970a7a49dfa7d551e776a6595f.png" },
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
  const list = stores.filter((s) => state.favs.includes(s.id));
  return list.length ? list : [stores[0]];
}
function shelfProducts() {
  const ids = new Set(favStores().map((s) => s.id));
  return products.filter((p) => ids.has(p.store));
}

function ico(name, size) {
  return `<img src="${ICON}${name}.svg" alt="" width="${size}" height="${size}" draggable="false">`;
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
function pinIcon(on) {
  const fill = on ? "#333" : "none";
  return `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l-.8 6H17l-5 7-5-7h2.8L9 3z" fill="${fill}" stroke="#333" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 16v5" stroke="#333" stroke-width="1.6" stroke-linecap="round"/></svg>`;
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

function cashbackBar() {
  bar.innerHTML = snaps.mainBar;
  const title = bar.querySelector(".appbar-title");
  if (title) title.hidden = true;
  const heart = bar.querySelector(".heart-btn");
  if (heart) heart.classList.add("is-off");
  const center = bar.querySelector(".appbar-center");
  if (center) center.insertAdjacentHTML("afterbegin", switchHtml());
}

function page(inner) {
  return `<main class="page main has-appbar is-front"><div class="main-inner">${inner}</div></main>`;
}

function cityMap(active) {
  const filtering = active && active !== "all";
  const rot = -0.2;
  const tilt = 0.52;
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  const P = (x, y, z = 0) => [x * c - y * s, (x * s + y * c) * tilt - z];
  const poly = (pts) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const rnd = (x, y) => {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return n - Math.floor(n);
  };
  const slab = (x, y, w, d, fill, z = 0) => `<polygon points="${poly([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)])}" fill="${fill}"/>`;
  const depth = (x, y) => x * s + y * c;
  const view = { x0: 123.11, y0: -18.17, vw: 122.49, vh: 134.13 };
  const palette = {
    grocery: { wall: "#f6f3ee", side: "#e3dcd2", tint: "#cfead4", dot: "#3cba6a" },
    food: { wall: "#f8f2eb", side: "#ead9c8", tint: "#ffd7b0", dot: "#f08a3c" },
    health: { wall: "#f4f7f9", side: "#d5e1e8", tint: "#d0e4f2", dot: "#5f9eb4" },
    fun: { wall: "#f8f2f5", side: "#ead7e0", tint: "#f7c9dc", dot: "#e06a9a" },
  };
  const roads = [[150, 0, 22, 270], [172, 70, 160, 16], [172, 150, 160, 16], [0, 100, 150, 16]];
  const holes = [
    { x: 48, y: 156, w: 46, d: 38 },
    { x: 18, y: 14, w: 34, d: 28 },
    { x: 196, y: 10, w: 40, d: 28 },
    { x: 204, y: 98, w: 34, d: 24 },
    { x: 190, y: 178, w: 50, d: 24 },
    { x: 36, y: 128, w: 48, d: 22 },
    { x: 188, y: 114, w: 30, d: 18 },
    { x: 188, y: 174, w: 52, d: 18 },
    { x: 248, y: 186, w: 14, d: 14 },
  ];
  const overlaps = (x, y, w, d, list) => list.some((h) => x < h.x + h.w && x + w > h.x && y < h.y + h.d && y + d > h.y);
  const zoneAt = (x, y) => {
    if (x < 150) return "grocery";
    if (y < 70) return "food";
    if (y < 150) return "health";
    return "fun";
  };
  const roofOf = (zone, n) => {
    if (zone === "grocery") return n > 0.7 ? "#c6e2c4" : "#e6dfd6";
    if (zone === "food") return n > 0.28 ? "#f0c09a" : "#e8d0b8";
    if (zone === "health") return n > 0.42 ? "#c9d8e4" : "#e3ddd4";
    return n > 0.3 ? "#f0c4d6" : "#e8d4dc";
  };
  function buildingSvg(x, y, w, d, h, wall, side, roof, mark) {
    const top = [P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h)];
    const south = [P(x, y + d, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x, y + d, h)];
    const west = [P(x, y, 0), P(x, y + d, 0), P(x, y + d, h), P(x, y, h)];
    const [sx, sy] = P(x + w / 2, y + d / 2, 0);
    let extra = "";
    if (mark === "plus") {
      const [cx, cy] = P(x + w / 2, y + d / 2, h + 0.2);
      extra = `<path d="M${(cx - 3.1).toFixed(1)} ${cy.toFixed(1)} h6.2 M${cx.toFixed(1)} ${(cy - 3.1).toFixed(1)} v6.2" stroke="#1f8f86" stroke-width="1.7" stroke-linecap="round"/>`;
    }
    return `<ellipse cx="${sx.toFixed(1)}" cy="${(sy + 1.2).toFixed(1)}" rx="${(Math.max(w, d) * 0.42).toFixed(1)}" ry="1.8" fill="rgba(0,16,36,.07)"/><polygon points="${poly(west)}" fill="${side}"/><polygon points="${poly(south)}" fill="${wall}"/><polygon points="${poly(top)}" fill="${roof}"/>${extra}`;
  }
  function treeSvg(x, y) {
    const [cx, cy] = P(x, y, 0);
    return `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="2.6" ry="1.15" fill="rgba(0,16,36,.08)"/><circle cx="${cx.toFixed(1)}" cy="${(cy - 3.4).toFixed(1)}" r="3.15" fill="#7cbe68"/><circle cx="${(cx - 1.2).toFixed(1)}" cy="${(cy - 4.6).toFixed(1)}" r="1.85" fill="#b6e3a4"/>`;
  }
  const pieces = [];
  const push = (zone, x, y, svg) => pieces.push({ zone, key: depth(x, y), svg });
  for (let y = 6; y < 250; y += 20) {
    for (let x = 6; x < 320;) {
      const n = rnd(x, y);
      const bw = n > 0.72 ? 32 : 18;
      const bd = 14;
      if (overlaps(x, y, bw, bd, roads) || overlaps(x, y, bw, bd, holes) || x + bw > 324) {
        x += 20;
        continue;
      }
      const zone = zoneAt(x + bw / 2, y + bd / 2);
      const look = palette[zone];
      const h = n > 0.92 ? 8.5 + n * 3 : 3.1 + n * 3.4;
      push(zone, x + bw, y + bd, buildingSvg(x, y, bw, bd, h, look.wall, look.side, roofOf(zone, n)));
      x += bw + 2.4;
    }
  }
  push("grocery", 84, 150, buildingSvg(36, 128, 48, 22, 4.2, "#f7f4ef", "#e4ddd4", "#6fbf86"));
  push("health", 218, 132, buildingSvg(188, 114, 30, 18, 7.2, "#f7fafb", "#d5e2ea", "#b7d0de", "plus"));
  push("fun", 240, 192, buildingSvg(188, 174, 52, 18, 4.4, "#fff", "#f4d5e2", "#eea8c6"));
  push("fun", 262, 200, buildingSvg(248, 186, 12, 12, 14, "#fff8e8", "#f3e2b0", "#ffdd2d"));
  const trees = [
    [60, 168], [78, 182], [70, 194],
    [28, 24], [42, 34],
    [208, 20], [224, 30],
    [214, 108],
    [204, 190], [228, 200],
  ];
  for (let y = 28; y < 250; y += 36) trees.push([143, y], [180, y]);
  trees.forEach(([x, y]) => {
    if (overlaps(x - 2, y - 2, 4, 4, roads)) return;
    push(zoneAt(x, y), x, y, treeSvg(x, y));
  });
  const [pinX, pinY] = P(72, 176, 0);
  push("grocery", 72, 176, `<circle cx="${pinX.toFixed(1)}" cy="${pinY.toFixed(1)}" r="5.6" fill="rgba(255,221,45,.42)"/><circle cx="${pinX.toFixed(1)}" cy="${pinY.toFixed(1)}" r="2.7" fill="#ffdd2d" stroke="#fff" stroke-width="1.1"/>`);
  [[158, 28, "#ffdd2d"], [160, 78, "#fff"], [157, 124, "#e85d4c"], [159, 188, "#5b8def"], [161, 230, "#fff"], [196, 76, "#fff"], [236, 75, "#ffdd2d"], [210, 156, "#fff"], [250, 155, "#e85d4c"], [48, 106, "#fff"], [96, 105, "#5b8def"]].forEach(([x, y, color]) => {
    push("road", x, y, slab(x, y, 5.2, 2.4, color, 0.55));
  });
  pieces.sort((a, b) => a.key - b.key);

  const grounds = {
    grocery: [slab(0, 0, 150, 260, palette.grocery.tint), slab(48, 156, 46, 38, "#c3e4ae", 0.16), slab(18, 14, 34, 28, "#d2ecc2", 0.14)],
    food: [slab(172, 0, 160, 70, palette.food.tint), slab(196, 10, 40, 28, "#f6d2ae", 0.12)],
    health: [slab(172, 86, 160, 64, palette.health.tint), slab(204, 98, 34, 24, "#d4e7c6", 0.12)],
    fun: [slab(172, 166, 160, 100, palette.fun.tint), slab(190, 178, 50, 24, "#f6cddd", 0.1)],
  };
  const ground = Object.entries(grounds).map(([id, parts]) => {
    const dim = filtering && id !== active;
    return `<g class="zone-ground${dim ? " is-dim" : ""}">${parts.join("")}</g>`;
  }).join("");
  const roadSvg = [
    slab(150, 0, 22, 270, "#b7c2cc", 0.16),
    slab(152.4, 0, 17.2, 270, "#e4ebf1", 0.3),
    slab(172, 70, 160, 16, "#b7c2cc", 0.16),
    slab(172, 72.4, 160, 11.2, "#e4ebf1", 0.3),
    slab(172, 150, 160, 16, "#b7c2cc", 0.16),
    slab(172, 152.4, 160, 11.2, "#e4ebf1", 0.3),
    slab(0, 100, 150, 16, "#b7c2cc", 0.16),
    slab(0, 102.4, 148, 11.2, "#e4ebf1", 0.3),
  ];
  for (let y = 10; y < 260; y += 14) roadSvg.push(slab(159.4, y, 2.6, 6.4, "#fff", 0.46));
  for (let x = 184; x < 320; x += 16) {
    roadSvg.push(slab(x, 76.2, 6.6, 2.4, "#fff", 0.46));
    roadSvg.push(slab(x, 156.2, 6.6, 2.4, "#fff", 0.46));
  }
  for (let x = 10; x < 140; x += 16) roadSvg.push(slab(x, 106.2, 6.6, 2.4, "#fff", 0.46));
  const body = pieces.map((piece) => {
    const dim = filtering && piece.zone !== "road" && piece.zone !== active;
    return `<g class="piece${dim ? " is-dim" : ""}">${piece.svg}</g>`;
  }).join("");
  const hits = [
    [0, 0, 150, 100, "grocery"],
    [0, 116, 150, 150, "grocery"],
    [172, 0, 160, 70, "food"],
    [172, 86, 160, 64, "health"],
    [172, 166, 160, 100, "fun"],
  ].map(([x, y, w, d, id]) => {
    const z = zones.find((item) => item.id === id);
    const action = filtering ? `data-act="filter" data-zone="${id}"` : `data-go="/zone/${id}"`;
    return `<polygon class="ov-hit" points="${poly([P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)])}" ${action} role="button" aria-label="${z.title}"></polygon>`;
  }).join("");
  const labelAt = (x, y) => {
    const [sx, sy] = P(x, y, 5);
    return `left:${((sx - view.x0) / view.vw * 100).toFixed(1)}%;top:${((sy - view.y0) / view.vh * 100).toFixed(1)}%`;
  };
  const labels = [
    ["grocery", 116, 172],
    ["food", 190, 40],
    ["health", 196, 118],
    ["fun", 186, 188],
  ].map(([id, x, y]) => {
    const z = zones.find((item) => item.id === id);
    const on = filtering && id === active;
    const dim = filtering && id !== active;
    const action = filtering ? `data-act="filter" data-zone="${id}"` : `data-go="/zone/${id}"`;
    return `<button type="button" class="ov-city-label${on ? " is-on" : ""}${dim ? " is-dim" : ""} tap" style="${labelAt(x, y)}" ${action} aria-pressed="${on}"><b><i style="background:${palette[id].dot}"></i>${z.title}</b><small>${z.dist}</small></button>`;
  }).join("");
  return `<div class="ov-city${filtering ? " is-filtered" : ""}"><svg viewBox="${view.x0.toFixed(1)} ${view.y0.toFixed(1)} ${view.vw.toFixed(1)} ${view.vh.toFixed(1)}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Мини-город с зонами кэшбэка"><rect x="${view.x0.toFixed(1)}" y="${view.y0.toFixed(1)}" width="${view.vw.toFixed(1)}" height="${view.vh.toFixed(1)}" fill="#e4dfd6"/>${ground}${roadSvg.join("")}${body}${hits}</svg>${labels}</div>`;
}

function pointsWord(n) {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return "точка";
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return "точки";
  return "точек";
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
  const primary = fav[0];
  const loved = state.favs.includes(primary.id);
  const names = fav.map((s) => s.name).join(", ");
  return `
    <div class="ov-block">
      <div class="card-header" style="padding-left:4px;padding-right:4px">
        <div class="card-header-text">
          <h2 class="card-title">Карта кэшбэка</h2>
          <p class="card-subtitle">Ближайшая точка по времени и гео</p>
        </div>
      </div>
      ${cityMap("all")}
    </div>
    <section class="card">
      <div class="card-header">
        <div class="card-header-text">
          <h2 class="card-title">Товары рядом</h2>
          <p class="card-subtitle">${names}</p>
        </div>
        <button type="button" class="ov-iconbtn tap" data-act="fav" data-id="${primary.id}" aria-pressed="${loved}" aria-label="В избранное">${heartIcon(loved)}</button>
        <button type="button" class="ov-iconbtn tap" data-act="pin" aria-pressed="${state.pinned}" aria-label="Закрепить на главной">${pinIcon(state.pinned)}</button>
      </div>
      <div class="hscroll">${shelfProducts().map(productCard).join("")}</div>
    </section>
    <section class="card">
      <div class="card-header">
        <div class="card-header-text">
          <h2 class="card-title">Быстрые действия</h2>
          <p class="card-subtitle">${state.pinActions ? "Закреплены в кэшбэке" : "Можно закрепить в разделе"}</p>
        </div>
        <button type="button" class="ov-iconbtn tap" data-act="pin-actions" aria-pressed="${state.pinActions}" aria-label="Закрепить действия">${pinIcon(state.pinActions)}</button>
      </div>
      <div class="nav-actions" style="margin:0 auto 16px">
        <button type="button" class="tap nav-action" data-go="/scenario/instore"><span class="nav-action-icon">${ico("food", 28)}</span><span class="nav-action-label">Я в магазине</span></button>
        <button type="button" class="tap nav-action" data-go="/scenario/home"><span class="nav-action-icon">${ico("location", 28)}</span><span class="nav-action-label">Еду домой</span></button>
        <button type="button" class="tap nav-action" data-go="/scenario/poster"><span class="nav-action-icon">${ico("gift", 28)}</span><span class="nav-action-label">У афиши</span></button>
        <button type="button" class="tap nav-action" data-go="/scenario/event"><span class="nav-action-icon">${ico("edit", 28)}</span><span class="nav-action-label">Событие</span></button>
      </div>
    </section>
    <div class="ov-pad">
      <button type="button" class="ov-plan tap" data-go="/plan">
        <span><b>Спланировать поход за выгодой</b><small>${state.routeSaved ? "Маршрут сохранён · до 340 ₽" : "3 точки · до 340 ₽ кэшбэка"}</small></span>
        ${chev()}
      </button>
    </div>
    ${state.event ? `<div class="ov-pad"><button type="button" class="cell tap card" data-go="/event" style="border-radius:24px;box-shadow:var(--shadow-card)">
      <span class="ov-iconbtn">${ico("edit", 18)}</span>
      <span class="cell-text"><span class="cell-title">${labelOf(whens, state.event.when)}</span><span class="cell-sub">${labelOf(wheres, state.event.where)} · ${labelOf(whys, state.event.why)}</span></span>
      ${chev()}
    </button></div>` : ""}
    <div class="ov-head">
      <div class="card-header" style="padding-left:4px;padding-right:4px">
        <div class="card-header-text"><h2 class="card-title">Магазины с товарами</h2><p class="card-subtitle">Рядом и у дома</p></div>
      </div>
    </div>
    <div class="hscroll">${stores.map((s) => {
      const on = state.favs.includes(s.id);
      return `<div class="ov-store">
        <button type="button" class="ov-heart ov-iconbtn tap" data-act="fav" data-id="${s.id}" aria-pressed="${on}" aria-label="В избранное">${heartIcon(on)}</button>
        <button type="button" class="ov-store-top tap" data-go="/store/${s.id}">${logo(s.id)}<span><b>${s.name}</b><small>${s.addr}</small></span></button>
        <button type="button" class="ov-meta tap" data-go="/store/${s.id}">${countOf(s.id)} товаров с кэшбэком</button>
        <div class="ov-dist">${s.dist} ${s.from}</div>
      </div>`;
    }).join("")}</div>
    <div class="ov-head">
      <div class="card-header" style="padding-left:4px;padding-right:4px">
        <div class="card-header-text"><h2 class="card-title">Места с выгодой</h2><p class="card-subtitle">От дома, работы и по пути</p></div>
      </div>
    </div>
    <div class="hscroll">${places.map((p) => `<button type="button" class="ov-place tap" data-go="/place/${p.id}">
      <span class="ov-place-top">${p.store ? logo(p.store) : `<span class="ov-iconbtn">${ico("location", 20)}</span>`}<span><b>${p.name}</b><small>${p.sub}</small></span></span>
      <span class="ov-dist">${p.meta}</span>
    </button>`).join("")}</div>`;
}

function pinnedBlock() {
  if (!state.pinned && !state.pinActions) return "";
  const shelf = state.pinned ? `<section class="card"><div class="card-header"><div class="card-header-text"><h2 class="card-title">Закреплено</h2><p class="card-subtitle">${favStores().map((s) => s.name).join(", ")}</p></div></div><div class="hscroll">${shelfProducts().slice(0, 8).map(productCard).join("")}</div></section>` : "";
  const actions = state.pinActions ? `<div class="nav-actions" style="margin:0 auto">
    <button type="button" class="tap nav-action" data-go="/scenario/instore"><span class="nav-action-icon">${ico("food", 28)}</span><span class="nav-action-label">В магазине</span></button>
    <button type="button" class="tap nav-action" data-go="/scenario/home"><span class="nav-action-icon">${ico("location", 28)}</span><span class="nav-action-label">Домой</span></button>
    <button type="button" class="tap nav-action" data-go="/scenario/poster"><span class="nav-action-icon">${ico("gift", 28)}</span><span class="nav-action-label">Афиша</span></button>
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

function showSub(title, inner) {
  bar.innerHTML = simpleBar(title);
  stage.innerHTML = page(inner);
}

function chips(list, key) {
  return `<div class="ov-chips">${list.map((item) => `<button type="button" class="tap chip chip-m${state.draft[key] === item.id ? " is-active" : ""}" data-act="draft" data-key="${key}" data-val="${item.id}"><span class="chip-text">${item.label}</span></button>`).join("")}</div>`;
}

function subView(parts) {
  const [a, b] = parts;
  if (a === "zone") {
    const active = b === "all" || zones.some((z) => z.id === b) ? b : null;
    if (!active) return missing();
    const z = byId(zones, active);
    const rows = zonePoints(active);
    const filters = [{ id: "all", title: "Все" }, ...zones];
    showSub("Карта", `
      <div class="ov-chips">${filters.map((item) => `<button type="button" class="tap chip chip-m${item.id === active ? " is-active" : ""}" data-act="filter" data-zone="${item.id}"><span class="chip-text">${item.title}</span></button>`).join("")}</div>
      <div class="ov-block">${cityMap(active)}</div>
      <div class="ov-block">
        <h2 class="card-title">${z ? z.title : "Все зоны"}</h2>
        <p class="card-subtitle" style="margin-top:8px">${rows.length} ${pointsWord(rows.length)}${z ? ` · ${z.geo}. ${z.note}.` : " · без фильтра по теме."}</p>
      </div>
      ${rows.map((r) => `<button type="button" class="cell tap" data-go="${r.go}">${r.logoId ? logo(r.logoId) : `<span class="ov-iconbtn">${ico("location", 18)}</span>`}<span class="cell-text"><span class="cell-title">${r.title}</span><span class="cell-sub">${r.sub}</span></span>${chev()}</button>`).join("")}
      ${z && z.store ? `<div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-go="/store/${z.store}">Открыть товары</button></div>` : ""}
    `);
    return;
  }
  if (a === "store") {
    const s = storeBy(b);
    if (!s) return missing();
    const list = products.filter((p) => p.store === s.id);
    const on = state.favs.includes(s.id);
    showSub(s.name, `
      <div class="card" style="display:flex;gap:12px;align-items:center;padding:16px">${logo(s.id)}<div class="card-header-text"><h2 class="card-title">${s.name}</h2><p class="card-subtitle">${s.addr} · ${s.dist} ${s.from}</p></div></div>
      ${s.id === "pyaterochka" ? `<div class="ov-note"><b>В этом месяце мимо прошло 640 ₽</b>Кэшбэк был на товарах, которые вы обычно берёте здесь.</div>` : ""}
      <div class="card-header"><div class="card-header-text"><h2 class="card-title">Товары с кэшбэком</h2><p class="card-subtitle">${list.length} в этой подборке</p></div>
        <button type="button" class="ov-iconbtn tap" data-act="fav" data-id="${s.id}" aria-pressed="${on}">${heartIcon(on)}</button>
      </div>
      <div class="hscroll">${list.map(productCard).join("")}</div>
      <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-act="pin-store" data-id="${s.id}">${state.pinned && on ? "Подборка уже на главной" : "Закрепить подборку в кэшбэке"}</button></div>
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
    if (id === "poster") {
      showSub("Рядом с афишей", `
        <div class="ov-block"><h2 class="card-title">Сегодня рядом</h2><p class="card-subtitle" style="margin-top:8px">События, до которых есть кэшбэк, и место сразу после.</p></div>
        <button type="button" class="cell tap" data-go="/place/route-karo"><span class="cell-text"><span class="cell-title">Каро · 20:10</span><span class="cell-sub">Кэшбэк 5% на билет · 1,1 км</span></span>${chev()}</button>
        <button type="button" class="cell tap" data-go="/place/route-vv">${logo("vkusvill")}<span class="cell-text"><span class="cell-title">ВкусВилл после сеанса</span><span class="cell-sub">7% · 900 м по пути</span></span>${chev()}</button>
        <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-go="/zone/fun">Показать на карте</button></div>
      `);
      return;
    }
    showSub("Событие", `
      <div class="ov-block"><h2 class="card-title">Когда и куда</h2><p class="card-subtitle" style="margin-top:8px">Запомним точку и напомним. Карта кэшбэка откроется к этому времени.</p></div>
      <div class="ov-field">Когда</div>${chips(whens, "when")}
      <div class="ov-field">Где</div>${chips(wheres, "where")}
      <div class="ov-field">Зачем</div>${chips(whys, "why")}
      <button type="button" class="ov-check tap${state.draft.push ? " on" : ""}" data-act="draft-push"><i>${state.draft.push ? "✓" : ""}</i><span>Напомнить пушем</span></button>
      <div class="ov-pad"><button type="button" class="tap btn btn-l btn-primary" data-act="save-event">Запомнить</button></div>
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
}

function toggleFav(id) {
  const i = state.favs.indexOf(id);
  const store = storeBy(id);
  if (!store) return;
  if (i >= 0) state.favs.splice(i, 1);
  else state.favs.push(id);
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
