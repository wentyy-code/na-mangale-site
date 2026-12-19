/* ╨Э╨░ ╨╝╨░╨╜╨│╨░╨╗╨╡ тАФ ╨╝╨╡╨╜╤О, ╨║╨╛╤А╨╖╨╕╨╜╨░, ╨╕╨╖╨▒╤А╨░╨╜╨╜╨╛╨╡ ╨╕ ╨┐╨╡╤А╨╡╨║╨╗╤О╤З╨╡╨╜╨╕╨╡ ╤Б╤В╨╕╨╗╨╡╨╣. */

const products = [
  { id: "sh1", name: "╨и╨░╤Г╤А╨╝╨░ ╤Б ╨║╤Г╤А╨╕╤Ж╨╡╨╣", price: 300, cat: "shawarma", unit: "", keys: "╨║╤Г╤А╨╕╤Ж╨░ ╨║╤Г╤А╨╕╨╜╨░╤П ╨╗╤О╨╗╤П╤И╨░ ╨╝╤П╤Б╨╛" },
  { id: "sh2", name: "╨и╨░╤Г╤А╨╝╨░ ╤Б╨╛ ╤Б╨▓╨╕╨╜╨╕╨╜╨╛╨╣", price: 300, cat: "shawarma", unit: "", keys: "╤Б╨▓╨╕╨╜╨╕╨╜╨░ ╤Б╨▓╨╕╨╜╨░╤П ╨╗╤О╨╗╤П╤И╨░ ╨╝╤П╤Б╨╛" },
  { id: "sh3", name: "╨Ь╨╡╨│╨░-╤И╨░╤Г╤А╨╝╨░ ╤Б ╨║╤Г╤А╨╕╤Ж╨╡╨╣", price: 550, cat: "shawarma", unit: "", keys: "╨║╤Г╤А╨╕╤Ж╨░ ╨║╤Г╤А╨╕╨╜╨░╤П ╨▒╨╛╨╗╤М╤И╨░╤П ╨╗╤О╨╗╤П╤И╨░" },
  { id: "sh4", name: "╨е╨╛╤В-╨┤╨╛╨│ ╤Б ╨╗╤О╨╗╤П╤И╨╛╨╣ (2 ╤Б╨╛╤Б╨╕╤Б╨║╨╕)", price: 250, cat: "shawarma", unit: "", keys: "╤Б╨╛╤Б╨╕╤Б╨║╨╕ ╤Е╨╛╤В-╨┤╨╛╨│ ╨╗╤О╨╗╤П╤И╨░" },
  { id: "sh5", name: "╨и╨░╤Г╤А╨╝╨░ ╤Б ╨│╨╛╨▓╤П╨╢╤М╨╡╨╣ ╨║╨╛╤В╨╗╨╡╤В╨╛╨╣", price: 300, cat: "shawarma", unit: "", keys: "╨│╨╛╨▓╤П╨┤╨╕╨╜╨░ ╨│╨╛╨▓╤П╨╢╤М╤П ╨╗╤О╨╗╤П╤И╨░" },

  { id: "gr1", name: "╨и╨░╤И╨╗╤Л╨║ ╨║╤Г╤А╨╕╨╜╤Л╨╣", price: 200, cat: "grill", unit: "╨╖╨░ 100 ╨│", keys: "╤Б╨▓╨╕╨╜╨╕╨╜╨░ ╤Б╨▓╨╕╨╜╨╛╨╣ ╤И╨░╤И╨╗╤Л╨║ ╨╝╤П╤Б╨╛ ╨╝╨░╨╜╨│╨░╨╗" },
  { id: "gr2", name: "╨и╨░╤И╨╗╤Л╨║ ╨╕╨╖ ╤Б╨▓╨╕╨╜╨╛╨│╨╛ ╤И╨╡╨╕", price: 250, cat: "grill", unit: "╨╖╨░ 100 ╨│", keys: "╤Б╨▓╨╕╨╜╨╕╨╜╨░ ╤И╨╡╤П ╤И╨░╤И╨╗╤Л╨║ ╨╝╤П╤Б╨╛" },
  { id: "gr3", name: "╨и╨░╤И╨╗╤Л╨║ ╨▓ ╨║╨╗╨╕╤А╨╡ ╨╕╨╖ ╤Б╨▓╨╕╨╜╨╛╨╣ ╨│╤А╤Г╨┤╨╕╨╜╨║╨╕", price: 1400, cat: "grill", unit: "", keys: "╤Б╨▓╨╕╨╜╨╕╨╜╨░ ╨│╤А╤Г╨┤╨╕╨╜╨║╨░ ╨║╨╗╨╕╤А ╤И╨░╤И╨╗╤Л╨║" },
  { id: "gr4", name: "╨и╨░╤И╨╗╤Л╨║ ╨▓ ╨║╨╗╨╕╤А╨╡ ╨╕╨╖ ╤Б╨▓╨╕╨╜╨╛╨│╨╛ ╤И╨╡╨╕", price: 1600, cat: "grill", unit: "", keys: "╤Б╨▓╨╕╨╜╨╕╨╜╨░ ╤И╨╡╤П ╨║╨╗╨╕╤А ╤И╨░╤И╨╗╤Л╨║" },
  { id: "gr5", name: "╨Ъ╤Г╤А╨╕╤Ж╨░ ╨▓ ╨▒╨░╨╜╨║╨╡ (4 ╤И╤В.)", price: 350, cat: "grill", unit: "", keys: "╨║╤Г╤А╨╕╤Ж╨░ ╨║╤Г╤А╨╕╨╜╨░╤П ╨▒╨░╨╜╨║╨░" },
  { id: "gr6", name: "╨и╨░╤И╨╗╤Л╨║ ╨╕╨╖ ╨║╤Г╤А╨╕╤Ж╤Л", price: 200, cat: "grill", unit: "╨╖╨░ 100 ╨│", keys: "╨║╤Г╤А╨╕╤Ж╨░ ╨║╤Г╤А╨╕╨╜╨░╤П ╤И╨░╤И╨╗╤Л╨║ ╨╝╤П╤Б╨╛" },
  { id: "gr7", name: "╨б╤В╨╡╨╣╨║ ╨╕╨╖ ╤Б╨▓╨╕╨╜╨╕╨╜╤Л", price: 200, cat: "grill", unit: "╨╖╨░ 100 ╨│", keys: "╤Б╨▓╨╕╨╜╨╕╨╜╨░ ╤Б╤В╨╡╨╣╨║ ╨╝╤П╤Б╨╛" },
  { id: "gr8", name: "╨и╨░╤И╨╗╤Л╨║ ╨║╨╡╨▒╨░╨▒", price: 200, cat: "grill", unit: "╨╖╨░ 100 ╨│", keys: "╤Б╨▓╨╕╨╜╨╕╨╜╨░ ╨║╨╡╨▒╨░╨▒ ╨╝╤П╤Б╨╛" },

  { id: "sn1", name: "╨Ъ╨░╤А╤В╨╛╤И╨║╨░ ╤Д╤А╨╕", price: 230, cat: "snacks", unit: "╨┐╨╛╤А╤Ж╨╕╤П", keys: "╨║╨░╤А╤В╨╛╤Д╨╡╨╗╤М ╤Д╤А╨╕ ╨║╨░╤А╤В╨╛╤И╨║╨░" },
  { id: "sn2", name: "╨Э╨░╨│╨│╨╡╤В╤Б╤Л (7 ╤И╤В.)", price: 250, cat: "snacks", unit: "", keys: "╨║╤Г╤А╨╕╤Ж╨░ ╨╜╨░╨│╨│╨╡╤В╤Б╤Л" },
  { id: "sn3", name: "╨б╤Л╤А╨╜╤Л╨╡ ╤И╨░╤А╨╕╨║╨╕ ╤Б ╨║╨╡╤В╤З╤Г╨┐╨╛╨╝", price: 320, cat: "snacks", unit: "", keys: "╤Б╤Л╤А ╨║╨╡╤В╤З╤Г╨┐" },
  { id: "sn4", name: "╨Ы╤Г╨║╨╛╨▓╤Л╨╡ ╨║╨╛╨╗╤М╤Ж╨░", price: 250, cat: "snacks", unit: "", keys: "╨╗╤Г╨║ ╨║╨╛╨╗╤М╤Ж╨░" },
  { id: "sn5", name: "╨Ы╤Г╨║╨╛╨▓╤Л╨╣ ╤Б╨░╨╗╨░╤В", price: 250, cat: "snacks", unit: "", keys: "╨╗╤Г╨║ ╤Б╨░╨╗╨░╤В" }
];

const categoryNames = { shawarma: "╨и╨░╤Г╤А╨╝╨░", grill: "╨Ь╤П╤Б╨╛ ╨╜╨░ ╨╝╨░╨╜╨│╨░╨╗╨╡", snacks: "╨Ч╨░╨║╤Г╤Б╨║╨╕" };
const categoryOrder = ["shawarma", "grill", "snacks"];
const byId = Object.fromEntries(products.map(p => [p.id, p]));

const promos = [
  ["╨С╨╡╤Б╨┐╨╗╨░╤В╨╜╨░╤П ╨┤╨╛╤Б╤В╨░╨▓╨║╨░ ╨╛╤В 2000 тВ╜", "╨б╨╛╨▒╨╡╤А╨╕╤В╨╡ ╨▒╨╛╨╗╤М╤И╨╛╨╣ ╨╖╨░╨║╨░╨╖ тАФ ╨┤╨╛╤Б╤В╨░╨▓╨╕╨╝ ╨▒╤Л╤Б╤В╤А╨╛ ╨╕ ╨│╨╛╤А╤П╤З╨╕╨╝."],
  ["╨Ь╤П╤Б╨╛ ╨╜╨░ ╤Г╨│╨╗╤П╤Е", "╨У╨╛╤В╨╛╨▓╨╕╨╝ ╤И╨░╤И╨╗╤Л╨║ тАФ ╤Б╨╛╤З╨╜╤Л╨╣, ╨┤╤Л╨╝╨╜╤Л╨╣ ╨╕ ╨┐╤А╤П╨╝╨╛ ╤Б ╨╝╨░╨╜╨│╨░╨╗╨░."],
  ["╨У╨╛╤А╤П╤З╨░╤П ╨┐╨╛╨┤╨░╤З╨░", "╨Ф╨╛╨▒╨░╨▓╤М╤В╨╡ ╨╗╤О╨▒╨╕╨╝╤Л╨╡ ╨╖╨░╨║╤Г╤Б╨║╨╕ ╨║ ╨╝╤П╤Б╤Г ╨╜╨░ ╨╝╨░╨╜╨│╨░╨╗╨╡."],
  ["╨Ч╨░╨║╨░╨╖ ╨╖╨░ ╨┐╨░╤А╤Г ╨╝╨╕╨╜╤Г╤В", "╨б╨╛╨▒╨╡╤А╨╕╤В╨╡ ╨╖╨░╨║╨░╨╖ ╨╕ ╨▓╤Л╨▒╨╡╤А╨╕╤В╨╡ ╤З╤В╨╛-╤В╨╛ ╨▓╨║╤Г╤Б╨╜╨╛╨╡ ╨▓ ╨┐╨░╤А╤Г ╨║╨╗╨╕╨║╨╛╨▓."]
];

const THEMES = {
  balans: { file: "style-balans.css", title: "╨С╨░╨╗╨░╨╜╤Б", color: "#11100f" },
  neon: { file: "style-neon.css", title: "╨Э╨╛╤З╨╜╨╛╨╣ ╨╜╨╡╨╛╨╜", color: "#0d0705" },
  kraft: { file: "style-kraft.css", title: "╨Ъ╤А╨░╤Д╤В", color: "#efe3c8" },
  indigo: { file: "style-indigo.css", title: "╨Ш╨╜╨┤╨╕╨│╨╛", color: "#0f1522" }
};

const STORAGE = {
  theme: "na-mangale-theme",
  cart: "na-mangale-cart",
  favs: "na-mangale-favorites"
};

const DELIVERY_FREE_FROM = 2000;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let category = "all";
let favouritesOnly = false;
let promoIndex = 0;
let promoPaused = false;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

function money(value) {
  return value.toLocaleString("ru-RU") + " тВ╜";
}

function plural(count, one, few, many) {
  const n10 = count % 10;
  const n100 = count % 100;
  if (n10 === 1 && n100 !== 11) return one;
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return few;
  return many;
}

function normalize(value) {
  return String(value)
    .toLowerCase()
    .replace(/╤С/g, "╨╡")
    .replace(/[^a-z╨░-╤П0-9]+/g, " ")
    .trim();
}

function stem(word) {
  return word.length > 5 ? word.slice(0, word.length - 2) : word;
}

function matchesQuery(product, query) {
  if (!query) return true;
  const haystack = normalize(product.name + " " + product.keys);
  return normalize(query).split(" ").every(word => {
    if (!word) return true;
    const short = stem(word);
    return haystack.includes(word) || (short !== word && haystack.includes(short));
  });
}

let cart = readStorage(STORAGE.cart, {});
if (!cart || typeof cart !== "object" || Array.isArray(cart)) cart = {};
Object.keys(cart).forEach(id => {
  if (!byId[id] || !Number.isInteger(cart[id]) || cart[id] < 1) delete cart[id];
});

const favourites = new Set(
  (readStorage(STORAGE.favs, []) || []).filter(id => byId[id])
);

const grid = document.getElementById("menuGrid");
const search = document.getElementById("search");
const cartButton = document.getElementById("cart");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const cartList = document.getElementById("cartList");
const cartEmpty = document.getElementById("cartEmpty");
const drawerTotal = document.getElementById("drawerTotal");
const deliveryMeter = document.getElementById("deliveryMeter");
const deliveryText = document.getElementById("deliveryText");
const deliveryBar = document.getElementById("deliveryBar");
const checkoutButton = document.getElementById("checkout");
const favToggle = document.getElementById("favToggle");
const favCount = document.getElementById("favCount");
const toast = document.getElementById("toast");
const themeLink = document.getElementById("themeStylesheet");
const themeColor = document.getElementById("themeColor");
const docDialog = document.getElementById("docDialog");
const docTitle = document.getElementById("docTitle");
const docBody = document.getElementById("docBody");

function renderFavouritesCount() {
  favCount.textContent = favourites.size;
  favToggle.setAttribute("aria-pressed", String(favouritesOnly));
  favToggle.classList.toggle("is-active", favouritesOnly);
}

function setFavouriteButton(button, active, name) {
  button.classList.toggle("is-fav", active);
  button.setAttribute("aria-pressed", String(active));
  button.setAttribute("aria-label", (active ? "╨г╨▒╤А╨░╤В╤М ╨╕╨╖ ╨╕╨╖╨▒╤А╨░╨╜╨╜╨╛╨│╨╛: " : "╨Т ╨╕╨╖╨▒╤А╨░╨╜╨╜╨╛╨╡: ") + name);
  const icon = button.querySelector("span");
  if (icon) icon.textContent = active ? "тЩе" : "тЩб";
}

function render() {
  const query = search.value.trim();
  const list = products.filter(product => {
    const inCategory = category === "all" || product.cat === category;
    const inFavourites = !favouritesOnly || favourites.has(product.id);
    return inCategory && inFavourites && matchesQuery(product, query);
  });

  grid.innerHTML = "";

  if (!list.length) {
    const message = favouritesOnly
      ? "╨Т ╨╕╨╖╨▒╤А╨░╨╜╨╜╨╛╨╝ ╨┐╨╛╨║╨░ ╨┐╤Г╤Б╤В╨╛ тАФ ╨┤╨╛╨▒╨░╨▓╤М╤В╨╡ ╨▒╨╗╤О╨┤╨╛ ╨╕╨╖ ╨╝╨╡╨╜╤О."
      : "╨Э╨╕╤З╨╡╨│╨╛ ╨╜╨╡ ╨╜╨░╨╣╨┤╨╡╨╜╨╛. ╨Я╨╛╨┐╤А╨╛╨▒╤Г╨╣╤В╨╡ ╨┤╤А╤Г╨│╨╛╨╣ ╨╖╨░╨┐╤А╨╛╤Б.";
    grid.innerHTML = `<div class="empty">${message}</div>`;
    return;
  }

  categoryOrder.forEach(key => {
    const groupProducts = list.filter(product => product.cat === key);
    if (!groupProducts.length) return;

    const section = document.createElement("section");
    section.className = "menu-group";

    const heading = document.createElement("div");
    heading.className = "menu-group-head";
    const countLabel = String(groupProducts.length).padStart(2, "0") + " " +
      plural(groupProducts.length, "╨┐╨╛╨╖╨╕╤Ж╨╕╤П", "╨┐╨╛╨╖╨╕╤Ж╨╕╨╕", "╨┐╨╛╨╖╨╕╤Ж╨╕╨╣").toUpperCase();
    heading.innerHTML = `<h3>${categoryNames[key]}</h3><span>${countLabel}</span>`;

    const groupGrid = document.createElement("div");
    groupGrid.className = "menu-group-grid";

    groupProducts.forEach(product => {
      const card = document.createElement("article");
      card.className = "dish";
      const active = favourites.has(product.id);

      card.innerHTML = `
        <div class="dish-top">
          <div>
            <h3>${product.name}</h3>
            <div class="unit">${product.unit || "╨┐╨╛╨┤╨░╤З╨░ ╨┐╤А╤П╨╝╨╛ ╤Б ╨╝╨░╨╜╨│╨░╨╗╨░"}</div>
          </div>
          <button class="fav${active ? " is-fav" : ""}" type="button" data-id="${product.id}" aria-pressed="${active}"
            aria-label="${active ? "╨г╨▒╤А╨░╤В╤М ╨╕╨╖ ╨╕╨╖╨▒╤А╨░╨╜╨╜╨╛╨│╨╛: " : "╨Т ╨╕╨╖╨▒╤А╨░╨╜╨╜╨╛╨╡: "}${product.name}">
            <span aria-hidden="true">${active ? "тЩе" : "тЩб"}</span>
          </button>
        </div>
        <div class="dish-bottom">
          <span class="price">${money(product.price)}</span>
          <button class="add" type="button" data-add="${product.id}" aria-label="╨Ф╨╛╨▒╨░╨▓╨╕╤В╤М: ${product.name}">+ ╨Ф╨╛╨▒╨░╨▓╨╕╤В╤М</button>
        </div>
      `;

      card.querySelector("[data-add]").addEventListener("click", () => addToCart(product));
      card.querySelector(".fav").addEventListener("click", () => toggleFavourite(product.id));
      groupGrid.appendChild(card);
    });

    section.appendChild(heading);
    section.appendChild(groupGrid);
    grid.appendChild(section);
  });
}

function toggleFavourite(id) {
  const product = byId[id];
  if (!product) return;
  const active = !favourites.has(id);
  if (active) favourites.add(id);
  else favourites.delete(id);

  writeStorage(STORAGE.favs, [...favourites]);
  document.querySelectorAll(`.fav[data-id="${id}"]`).forEach(button => {
    setFavouriteButton(button, active, product.name);
  });
  renderFavouritesCount();

  if (favouritesOnly) render();
  showToast(active ? `${product.name} тАФ ╨▓ ╨╕╨╖╨▒╤А╨░╨╜╨╜╨╛╨╝` : `${product.name} тАФ ╤Г╨▒╤А╨░╨╜╨╛ ╨╕╨╖ ╨╕╨╖╨▒╤А╨░╨╜╨╜╨╛╨│╨╛`);
}

favToggle.addEventListener("click", () => {
  favouritesOnly = !favouritesOnly;
  renderFavouritesCount();
  render();
});

function cartItems() {
  return Object.keys(cart)
    .map(id => ({ product: byId[id], qty: cart[id] }))
    .filter(item => item.product);
}

function cartTotal() {
  return cartItems().reduce((sum, item) => sum + item.product.price * item.qty, 0);
}

function cartCount() {
  return cartItems().reduce((sum, item) => sum + item.qty, 0);
}

function saveCart() {
  writeStorage(STORAGE.cart, cart);
}

function renderCart() {
  const items = cartItems();
  const count = cartCount();
  const total = cartTotal();

  cartCountEl.textContent = count;
  cartTotalEl.textContent = money(total);
  drawerTotal.textContent = money(total);
  checkoutButton.disabled = !items.length;

  cartEmpty.hidden = items.length > 0;
  cartList.hidden = items.length === 0;
  cartList.innerHTML = "";

  items.forEach(({ product, qty }) => {
    const item = document.createElement("li");
    item.className = "drawer-item";

    const info = document.createElement("div");
    const name = document.createElement("p");
    name.className = "drawer-item-name";
    name.textContent = product.name;
    info.appendChild(name);
    if (product.unit) {
      const unit = document.createElement("p");
      unit.className = "drawer-item-unit";
      unit.textContent = product.unit;
      info.appendChild(unit);
    }

    const price = document.createElement("span");
    price.className = "drawer-item-price";
    price.textContent = money(product.price * qty);

    const qtyWrap = document.createElement("div");
    qtyWrap.className = "qty";
    qtyWrap.innerHTML = `
      <button type="button" data-act="dec" data-id="${product.id}" aria-label="╨г╨╝╨╡╨╜╤М╤И╨╕╤В╤М: ${product.name}">тИТ</button>
      <span aria-live="polite">${qty}</span>
      <button type="button" data-act="inc" data-id="${product.id}" aria-label="╨г╨▓╨╡╨╗╨╕╤З╨╕╤В╤М: ${product.name}">+</button>
    `;

    item.append(info, price, qtyWrap);
    cartList.appendChild(item);
  });

  const remaining = Math.max(0, DELIVERY_FREE_FROM - total);
  const progress = Math.min(100, (total / DELIVERY_FREE_FROM) * 100);
  deliveryBar.style.width = progress + "%";
  deliveryMeter.classList.toggle("is-free", total >= DELIVERY_FREE_FROM);
  deliveryText.textContent = total >= DELIVERY_FREE_FROM
    ? "╨Ф╨╛╤Б╤В╨░╨▓╨║╨░ ╨▒╨╡╤Б╨┐╨╗╨░╤В╨╜╨░╤П тАФ ╨╝╨╛╨╢╨╜╨╛ ╨╛╤Д╨╛╤А╨╝╨╗╤П╤В╤М"
    : total === 0
      ? `╨С╨╡╤Б╨┐╨╗╨░╤В╨╜╨░╤П ╨┤╨╛╤Б╤В╨░╨▓╨║╨░ ╨╛╤В ${money(DELIVERY_FREE_FROM)}`
      : `╨Ф╨╛ ╨▒╨╡╤Б╨┐╨╗╨░╤В╨╜╨╛╨╣ ╨┤╨╛╤Б╤В╨░╨▓╨║╨╕ тАФ ${money(remaining)}`;
}

function addToCart(product) {
  cart[product.id] = (cart[product.id] || 0) + 1;
  saveCart();
  renderCart();

  cartButton.classList.remove("bump");
  void cartButton.offsetWidth;
  cartButton.classList.add("bump");

  showToast(`${product.name} тАФ ╨┤╨╛╨▒╨░╨▓╨╗╨╡╨╜╨╛`);
}

function changeQty(id, delta) {
  if (!byId[id]) return;
  const next = (cart[id] || 0) + delta;
  if (next <= 0) delete cart[id];
  else cart[id] = next;
  saveCart();
  renderCart();
}

cartList.addEventListener("click", event => {
  const button = event.target.closest("button[data-act]");
  if (!button) return;
  changeQty(button.dataset.id, button.dataset.act === "inc" ? 1 : -1);
});

let lastFocused = null;

function openCart() {
  lastFocused = document.activeElement;
  renderCart();
  cartDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartButton.setAttribute("aria-expanded", "true");
  document.body.classList.add("drawer-open");
  document.getElementById("cartClose").focus();
}

function closeCart() {
  if (!cartDrawer.classList.contains("open")) return;
  cartDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("drawer-open");
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

function trapFocus(event) {
  if (event.key !== "Tab" || !cartDrawer.classList.contains("open")) return;
  const focusable = [...cartDrawer.querySelectorAll(
    'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
  )].filter(element => element.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

document.addEventListener("keydown", event => {
  if (!cartDrawer.classList.contains("open")) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeCart();
  } else {
    trapFocus(event);
  }
});

cartButton.addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);

checkoutButton.addEventListener("click", () => {
  showToast("╨Ю╤Д╨╛╤А╨╝╨╗╨╡╨╜╨╕╨╡ ╨╖╨░╨║╨░╨╖╨░ ╨┐╨╛╨┤╨║╨╗╤О╤З╨╕╨╝ ╨┐╨╛╨╖╨╢╨╡ тАФ ╤Н╤В╨╛ ╨┤╨╡╨╝╨╛.");
});

let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

document.querySelectorAll(".cat").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".cat").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    category = button.dataset.category;
    render();
  });
});

search.addEventListener("input", render);

const heroArt = document.getElementById("heroArt");

if (heroArt) {
  let heroTimer = null;
  let heroAutoplayed = false;

  const playHeroScene = () => {
    heroArt.classList.remove("is-playing");
    void heroArt.offsetWidth;
    heroArt.classList.add("is-playing");
    clearTimeout(heroTimer);
    heroTimer = setTimeout(() => heroArt.classList.remove("is-playing"), 4400);
  };

  heroArt.addEventListener("pointerenter", event => {
    if (event.pointerType !== "touch") playHeroScene();
  });
  heroArt.addEventListener("click", playHeroScene);

  const autoPlayHero = () => {
    if (heroAutoplayed) return;
    heroAutoplayed = true;
    playHeroScene();
  };

  if ("IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          autoPlayHero();
          heroObserver.disconnect();
        }
      });
    }, { threshold: 0.55 });
    heroObserver.observe(heroArt);
  } else {
    setTimeout(autoPlayHero, 900);
  }
}

document.querySelectorAll("[data-cat-jump]").forEach(link => {
  link.addEventListener("click", event => {
    const cat = link.dataset.catJump;
    const btn = document.querySelector(".cat[data-category=\"" + cat + "\"]");
    if (btn) {
      event.preventDefault();
      btn.click();
      const menu = document.getElementById("menu");
      if (menu) menu.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  });
});

function applyTheme(key, persist) {
  const theme = THEMES[key];
  if (!theme) return;

  themeLink.href = theme.file;
  document.documentElement.dataset.theme = key;
  document.body.dataset.theme = key;
  themeColor.setAttribute("content", theme.color);
  document.title = `╨Э╨░ ╨╝╨░╨╜╨│╨░╨╗╨╡ тАФ ${theme.title}`;

  document.querySelectorAll(".theme-button[data-theme]").forEach(button => {
    const active = button.dataset.theme === key;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  if (persist) {
    try { localStorage.setItem(STORAGE.theme, key); } catch (e) {}
  }
}

document.querySelectorAll(".theme-button").forEach(button => {
  button.addEventListener("click", () => applyTheme(button.dataset.theme, true));
});

let initialTheme = "balans";
try {
  const saved = localStorage.getItem(STORAGE.theme);
  if (saved && THEMES[saved]) initialTheme = saved;
} catch (e) {}
applyTheme(initialTheme, false);

function nextPromo() {
  const box = document.getElementById("promo");
  box.classList.add("burning");

  setTimeout(() => {
    promoIndex = (promoIndex + 1) % promos.length;
    document.getElementById("promoTitle").textContent = promos[promoIndex][0];
    document.getElementById("promoText").textContent = promos[promoIndex][1];
    document.getElementById("promoIndex").textContent =
      String(promoIndex + 1).padStart(2, "0") + " / " + String(promos.length).padStart(2, "0");
    box.classList.remove("burning");
  }, 850);
}

const promoBox = document.getElementById("promo");
promoBox.addEventListener("mouseenter", () => { promoPaused = true; });
promoBox.addEventListener("mouseleave", () => { promoPaused = false; });
promoBox.addEventListener("focusin", () => { promoPaused = true; });
promoBox.addEventListener("focusout", () => { promoPaused = false; });

setInterval(() => {
  if (!reducedMotion && !promoPaused) nextPromo();
}, 6500);

const documents = {
  delivery: {
    title: "╨Ф╨╛╤Б╤В╨░╨▓╨║╨░ ╨╕ ╨╛╨┐╨╗╨░╤В╨░",
    html: `
      <p>╨С╨╡╤Б╨┐╨╗╨░╤В╨╜╨░╤П ╨┤╨╛╤Б╤В╨░╨▓╨║╨░ ╨┐╨╛ ╨│╨╛╤А╨╛╨┤╤Г тАФ ╨┐╤А╨╕ ╨╖╨░╨║╨░╨╖╨╡ ╨╛╤В 2000 тВ╜. ╨б╤В╨╛╨╕╨╝╨╛╤Б╤В╤М ╨┤╨╛╤Б╤В╨░╨▓╨║╨╕ ╨┐╤А╨╕ ╨╝╨╡╨╜╤М╤И╨╡╨╣ ╤Б╤Г╨╝╨╝╨╡ ╤Г╤В╨╛╤З╨╜╤П╨╣╤В╨╡ ╤Г ╨╛╨┐╨╡╤А╨░╤В╨╛╤А╨░.</p>
      <ul>
        <li>╨б╤А╨╡╨┤╨╜╨╡╨╡ ╨▓╤А╨╡╨╝╤П ╨┤╨╛╤Б╤В╨░╨▓╨║╨╕ тАФ 25тАУ40 ╨╝╨╕╨╜╤Г╤В.</li>
        <li>╨Ю╨┐╨╗╨░╤В╨░ ╨▓╨╛╨╖╨╝╨╛╨╢╨╜╨░ ╨╛╨╜╨╗╨░╨╣╨╜, ╨║╨░╤А╤В╨╛╨╣ ╨║╤Г╤А╤М╨╡╤А╤Г ╨╕╨╗╨╕ ╨╜╨░╨╗╨╕╤З╨╜╤Л╨╝╨╕.</li>
        <li>╨Ч╨░╨║╨░╨╖ ╨┤╨╛╤Б╤В╨░╨▓╨╕╨╝ ╨▓ ╤В╤С╨┐╨╗╨╛╨╝ ╤В╨╡╤А╨╝╨╛╨┐╨░╨║╨╡╤В╨╡ ╨┐╨╛ ╨▓╨╛╨╖╨╝╨╛╨╢╨╜╨╛╤Б╤В╨╕.</li>
      </ul>
      <h3>╨б╨░╨╝╨╛╨▓╤Л╨▓╨╛╨╖</h3>
      <p>╨Ч╨░╨║╨░╨╖╨░╤В╤М ╨╝╨╛╨╢╨╜╨╛ ╨┐╨╛ ╤В╨╡╨╗╨╡╤Д╨╛╨╜╤Г ╨╕╨╗╨╕ ╨╖╨┤╨╡╤Б╤М ╨╜╨░ ╤Б╨░╨╣╤В╨╡: ╤Б╨╛╨▒╨╡╤А╨╕╤В╨╡ ╨╖╨░╨║╨░╨╖, ╤Г╤В╨╛╤З╨╜╨╕╤В╨╡ ╨░╨┤╤А╨╡╤Б ╨╕ ╤Г╨┤╨╛╨▒╨╜╨╛╨╡ ╨▓╤А╨╡╨╝╤П.</p>
    `
  },
  privacy: {
    title: "╨Я╨╛╨╗╨╕╤В╨╕╨║╨░ ╨║╨╛╨╜╤Д╨╕╨┤╨╡╨╜╤Ж╨╕╨░╨╗╤М╨╜╨╛╤Б╤В╨╕",
    html: `
      <p>╨Ь╤Л ╨╛╨▒╤А╨░╨▒╨░╤В╤Л╨▓╨░╨╡╨╝ ╨║╨╛╨╜╤В╨░╨║╤В╨╜╤Л╨╡ ╨┤╨░╨╜╨╜╤Л╨╡ ╤В╨╛╨╗╤М╨║╨╛ ╨┤╨╗╤П ╨╛╤Д╨╛╤А╨╝╨╗╨╡╨╜╨╕╤П ╨╖╨░╨║╨░╨╖╨░ ╨╕ ╤Б╨▓╤П╨╖╨╕ ╨┐╨╛ ╨╖╨░╨║╨░╨╖╤Г: ╨╕╨╝╤П, ╤В╨╡╨╗╨╡╤Д╨╛╨╜, ╨░╨┤╤А╨╡╤Б ╨╕ ╨║╨╛╨╝╨╝╨╡╨╜╤В╨░╤А╨╕╨╣.</p>
      <p>╨Ф╨░╨╜╨╜╤Л╨╡ ╨╕╤Б╨┐╨╛╨╗╤М╨╖╤Г╤О╤В╤Б╤П ╤В╨╛╨╗╤М╨║╨╛ ╨┤╨╗╤П ╨╛╨▒╤А╨░╨▒╨╛╤В╨║╨╕ ╨╖╨░╨║╨░╨╖╨░. ╨Ь╤Л ╨╜╨╡ ╨┐╨╡╤А╨╡╨┤╨░╤С╨╝ ╨╕╤Е ╤В╤А╨╡╤В╤М╨╕╨╝ ╨╗╨╕╤Ж╨░╨╝, ╨║╤А╨╛╨╝╨╡ ╤Б╨╗╤Г╨╢╨▒ ╨┤╨╛╤Б╤В╨░╨▓╨║╨╕ ╨┐╨╛ ╨╜╨╡╨╛╨▒╤Е╨╛╨┤╨╕╨╝╨╛╤Б╤В╨╕.</p>
    `
  },
  offer: {
    title: "╨Я╤Г╨▒╨╗╨╕╤З╨╜╨░╤П ╨╛╤Д╨╡╤А╤В╨░",
    html: `
      <p>╨Ю╤Д╨╛╤А╨╝╨╗╤П╤П ╨╖╨░╨║╨░╨╖, ╨▓╤Л ╨┐╨╛╨┤╤В╨▓╨╡╤А╨╢╨┤╨░╨╡╤В╨╡ ╤Б╨╛╨│╨╗╨░╤Б╨╕╨╡ ╤Б ╤Г╤Б╨╗╨╛╨▓╨╕╤П╨╝╨╕ ╨┤╨╛╤Б╤В╨░╨▓╨║╨╕ ╨╕ ╨╛╨┐╨╗╨░╤В╤Л, ╤Г╨║╨░╨╖╨░╨╜╨╜╤Л╨╝╨╕ ╨╜╨░ ╤Б╨░╨╣╤В╨╡.</p>
      <p>╨Ь╨╡╨╜╤О ╨╕ ╤Ж╨╡╨╜╤Л ╨╜╨░ ╤Б╨░╨╣╤В╨╡ ╨╜╨╛╤Б╤П╤В ╨╕╨╜╤Д╨╛╤А╨╝╨░╤Ж╨╕╨╛╨╜╨╜╤Л╨╣ ╤Е╨░╤А╨░╨║╤В╨╡╤А ╨╕ ╨╝╨╛╨│╤Г╤В ╤Г╤В╨╛╤З╨╜╤П╤В╤М╤Б╤П ╨╛╨┐╨╡╤А╨░╤В╨╛╤А╨╛╨╝ ╨┐╤А╨╕ ╨┐╨╛╨┤╤В╨▓╨╡╤А╨╢╨┤╨╡╨╜╨╕╨╕ ╨╖╨░╨║╨░╨╖╨░.</p>
    `
  }
};

document.querySelectorAll("[data-doc]").forEach(button => {
  button.addEventListener("click", () => {
    const doc = documents[button.dataset.doc];
    if (!doc) return;
    docTitle.textContent = doc.title;
    docBody.innerHTML = doc.html;
    if (typeof docDialog.showModal === "function") docDialog.showModal();
    else docDialog.setAttribute("open", "");
  });
});

document.getElementById("docClose").addEventListener("click", () => docDialog.close());
docDialog.addEventListener("click", event => {
  if (event.target === docDialog) docDialog.close();
});

renderFavouritesCount();
render();
renderCart();
