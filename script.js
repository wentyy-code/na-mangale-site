/* На мангале — меню, корзина, избранное и переключение стилей. */

const products = [
  { id: "sh1", name: "Шаурма с курицей", price: 300, cat: "shawarma", unit: "", keys: "курица куриная люляша мясо" },
  { id: "sh2", name: "Шаурма со свининой", price: 300, cat: "shawarma", unit: "", keys: "свинина свиная люляша мясо" },
  { id: "sh3", name: "Мега-шаурма с курицей", price: 550, cat: "shawarma", unit: "", keys: "курица куриная большая люляша" },
  { id: "sh4", name: "Хот-дог с люляшой (2 сосиски)", price: 250, cat: "shawarma", unit: "", keys: "сосиски хот-дог люляша" },
  { id: "sh5", name: "Шаурма с говяжьей котлетой", price: 300, cat: "shawarma", unit: "", keys: "говядина говяжья люляша" },

  { id: "gr1", name: "Шашлык куриный", price: 200, cat: "grill", unit: "за 100 г", keys: "свинина свиной шашлык мясо мангал" },
  { id: "gr2", name: "Шашлык из свиного шеи", price: 250, cat: "grill", unit: "за 100 г", keys: "свинина шея шашлык мясо" },
  { id: "gr3", name: "Шашлык в клире из свиной грудинки", price: 1400, cat: "grill", unit: "", keys: "свинина грудинка клир шашлык" },
  { id: "gr4", name: "Шашлык в клире из свиного шеи", price: 1600, cat: "grill", unit: "", keys: "свинина шея клир шашлык" },
  { id: "gr5", name: "Курица в банке (4 шт.)", price: 350, cat: "grill", unit: "", keys: "курица куриная банка" },
  { id: "gr6", name: "Шашлык из курицы", price: 200, cat: "grill", unit: "за 100 г", keys: "курица куриная шашлык мясо" },
  { id: "gr7", name: "Стейк из свинины", price: 200, cat: "grill", unit: "за 100 г", keys: "свинина стейк мясо" },
  { id: "gr8", name: "Шашлык кебаб", price: 200, cat: "grill", unit: "за 100 г", keys: "свинина кебаб мясо" },

  { id: "sn1", name: "Картошка фри", price: 230, cat: "snacks", unit: "порция", keys: "картофель фри картошка" },
  { id: "sn2", name: "Наггетсы (7 шт.)", price: 250, cat: "snacks", unit: "", keys: "курица наггетсы" },
  { id: "sn3", name: "Сырные шарики с кетчупом", price: 320, cat: "snacks", unit: "", keys: "сыр кетчуп" },
  { id: "sn4", name: "Луковые кольца", price: 250, cat: "snacks", unit: "", keys: "лук кольца" },
  { id: "sn5", name: "Луковый салат", price: 250, cat: "snacks", unit: "", keys: "лук салат" }
];

const categoryNames = { shawarma: "Шаурма", grill: "Мясо на мангале", snacks: "Закуски" };
const categoryOrder = ["shawarma", "grill", "snacks"];
const byId = Object.fromEntries(products.map(p => [p.id, p]));

const promos = [
  ["Бесплатная доставка от 2000 ₽", "Соберите большой заказ — доставим быстро и горячим."],
  ["Мясо на углях", "Готовим шашлык — сочный, дымный и прямо с мангала."],
  ["Горячая подача", "Добавьте любимые закуски к мясу на мангале."],
  ["Заказ за пару минут", "Соберите заказ и выберите что-то вкусное в пару кликов."]
];

const THEMES = {
  balans: { file: "style-balans.css", title: "Баланс", color: "#11100f" },
  barber: { file: "style-barber.css", title: "Барбер", color: "#080809" },
  neon: { file: "style-neon.css", title: "Ночной неон", color: "#0d0705" },
  kraft: { file: "style-kraft.css", title: "Крафт", color: "#efe3c8" },
  indigo: { file: "style-indigo.css", title: "Индиго", color: "#0f1522" }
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
  return value.toLocaleString("ru-RU") + " ₽";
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
    .replace(/ё/g, "е")
    .replace(/[^a-zа-я0-9]+/g, " ")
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
  button.setAttribute("aria-label", (active ? "Убрать из избранного: " : "В избранное: ") + name);
  const icon = button.querySelector("span");
  if (icon) icon.textContent = active ? "♥" : "♡";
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
      ? "В избранном пока пусто — добавьте блюдо из меню."
      : "Ничего не найдено. Попробуйте другой запрос.";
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
      plural(groupProducts.length, "позиция", "позиции", "позиций").toUpperCase();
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
            <div class="unit">${product.unit || "подача прямо с мангала"}</div>
          </div>
          <button class="fav${active ? " is-fav" : ""}" type="button" data-id="${product.id}" aria-pressed="${active}"
            aria-label="${active ? "Убрать из избранного: " : "В избранное: "}${product.name}">
            <span aria-hidden="true">${active ? "♥" : "♡"}</span>
          </button>
        </div>
        <div class="dish-bottom">
          <span class="price">${money(product.price)}</span>
          <button class="add" type="button" data-add="${product.id}" aria-label="Добавить: ${product.name}">+ Добавить</button>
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
  showToast(active ? `${product.name} — в избранном` : `${product.name} — убрано из избранного`);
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
      <button type="button" data-act="dec" data-id="${product.id}" aria-label="Уменьшить: ${product.name}">−</button>
      <span aria-live="polite">${qty}</span>
      <button type="button" data-act="inc" data-id="${product.id}" aria-label="Увеличить: ${product.name}">+</button>
    `;

    item.append(info, price, qtyWrap);
    cartList.appendChild(item);
  });

  const remaining = Math.max(0, DELIVERY_FREE_FROM - total);
  const progress = Math.min(100, (total / DELIVERY_FREE_FROM) * 100);
  deliveryBar.style.width = progress + "%";
  deliveryMeter.classList.toggle("is-free", total >= DELIVERY_FREE_FROM);
  deliveryText.textContent = total >= DELIVERY_FREE_FROM
    ? "Доставка бесплатная — можно оформлять"
    : total === 0
      ? `Бесплатная доставка от ${money(DELIVERY_FREE_FROM)}`
      : `До бесплатной доставки — ${money(remaining)}`;
}

function addToCart(product) {
  cart[product.id] = (cart[product.id] || 0) + 1;
  saveCart();
  renderCart();

  cartButton.classList.remove("bump");
  void cartButton.offsetWidth;
  cartButton.classList.add("bump");

  showToast(`${product.name} — добавлено`);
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
  showToast("Оформление заказа подключим позже — это демо.");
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
  document.title = `На мангале — ${theme.title}`;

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

let initialTheme = "barber";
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
    title: "Доставка и оплата",
    html: `
      <p>Бесплатная доставка по городу — при заказе от 2000 ₽. Стоимость доставки при меньшей сумме уточняйте у оператора.</p>
      <ul>
        <li>Среднее время доставки — 25–40 минут.</li>
        <li>Оплата возможна онлайн, картой курьеру или наличными.</li>
        <li>Заказ доставим в тёплом термопакете по возможности.</li>
      </ul>
      <h3>Самовывоз</h3>
      <p>Заказать можно по телефону или здесь на сайте: соберите заказ, уточните адрес и удобное время.</p>
    `
  },
  privacy: {
    title: "Политика конфиденциальности",
    html: `
      <p>Мы обрабатываем контактные данные только для оформления заказа и связи по заказу: имя, телефон, адрес и комментарий.</p>
      <p>Данные используются только для обработки заказа. Мы не передаём их третьим лицам, кроме служб доставки по необходимости.</p>
    `
  },
  offer: {
    title: "Публичная оферта",
    html: `
      <p>Оформляя заказ, вы подтверждаете согласие с условиями доставки и оплаты, указанными на сайте.</p>
      <p>Меню и цены на сайте носят информационный характер и могут уточняться оператором при подтверждении заказа.</p>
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
