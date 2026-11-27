// run script helper //
function $(selector) {
  return document.querySelector(selector);
}

function $$(selector) {
  return document.querySelectorAll(selector);
}
// run script helper close //

// settings come from the files in js/config/ (edit those, not this file)
const GS = window.GS_CONFIG || {};
const SITE = GS.site || {};
if (!GS.site || !GS.shop || !GS.checkout) {
  console.error("G-Sneakers: a settings file in js/config/ did not load. Check the <script> tags in index.html.");
}

// mobile menu //
const menu = $("#menu");
const burger = $("#burger");

function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  burger.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
}

burger.addEventListener("click", function () {
  setMenu(!menu.classList.contains("open"));
});

// Close the menu after a link is tapped
$$("#menu a").forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});

// Close when tapping outside the navbar, pressing Esc, or growing to desktop size
document.addEventListener("click", function (e) {
  if (menu.classList.contains("open") && !e.target.closest(".navbar")) setMenu(false);
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") setMenu(false);
});

window.matchMedia("(min-width: 861px)").addEventListener("change", function (e) {
  if (e.matches) setMenu(false);
});
// mobile menu close //

// theme (light <-> dark): moon = switch to dark, sun = switch to light //
const themeBtn = $("#themeBtn");

function applyTheme(theme) {
  const dark = theme === "dark";
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  themeBtn.innerHTML = dark
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
  themeBtn.setAttribute("aria-pressed", dark);
  themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeBtn.setAttribute("title", dark ? "Light theme" : "Dark theme");
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
applyTheme(savedTheme === "dark" ? "dark" : "light");

themeBtn.addEventListener("click", function () {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

  // colours fade for half a second instead of snapping
  root.classList.add("theme-fade");
  applyTheme(next);
  setTimeout(function () { root.classList.remove("theme-fade"); }, 600);

  try { localStorage.setItem("theme", next); } catch (e) {}
});
// colour theme close //

// copyright year (updates itself every year) //
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
// copyright year close //

// active navbar link while scrolling //
const navLinks = Array.from($$("#menu a"));
const spyTargets = navLinks
  .map(function (a) { return { link: a, section: document.querySelector(a.getAttribute("href")) }; })
  .filter(function (t) { return t.section; });

function setActiveLink(link) {
  navLinks.forEach(function (a) {
    const on = a === link;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}

function updateActiveLink() {
  // the line a section must pass to count as "current"
  const line = window.scrollY + window.innerHeight * 0.35;
  let current = spyTargets[0];

  spyTargets.forEach(function (t) {
    if (t.section.offsetTop <= line && t.section.offsetTop >= current.section.offsetTop) current = t;
  });

  // at the very bottom the last section always wins (it can be too short to reach the line)
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = spyTargets.reduce(function (a, b) { return b.section.offsetTop > a.section.offsetTop ? b : a; });
  }

  // brands / testimonials / why-us sit between links, so they belong to Home
  if (window.scrollY < 40) current = spyTargets[0];

  setActiveLink(current.link);
}

let spyTicking = false;
function onSpyScroll() {
  if (spyTicking) return;
  spyTicking = true;
  requestAnimationFrame(function () { updateActiveLink(); spyTicking = false; });
}

window.addEventListener("scroll", onSpyScroll, { passive: true });
window.addEventListener("resize", onSpyScroll);
window.addEventListener("load", updateActiveLink);
navLinks.forEach(function (a) {
  a.addEventListener("click", function () { setActiveLink(a); });
});
updateActiveLink();
// active navbar link close //

// page loader //
const loader = $("#loader");

function hideLoader() {
  loader.classList.add("hide");
}

const LOADER = SITE.loader || {};   // timings are set in js/config/site.js

window.addEventListener("load", function () {
  setTimeout(hideLoader, LOADER.minShowMs ?? 500);
});
setTimeout(hideLoader, LOADER.maxWaitMs ?? 4000);   // safety: never stays forever

// page loader close //

// testimonials //
const TESTI = SITE.testimonials || {};   // text and speed are set in js/config/site.js
const texts = TESTI.texts && TESTI.texts.length ? TESTI.texts : [""];
let i = 0;
const t = document.getElementById("t");
t.textContent = texts[0];
setInterval(() => {
  t.style.opacity = 0;
  setTimeout(() => {
    i = (i + 1) % texts.length;
    t.textContent = texts[i];
    t.style.opacity = 1;
  }, TESTI.fadeMs ?? 400);
}, TESTI.intervalMs ?? 2500);
// testimonials close //

// back-to-top & move down //
const sections = $$("main > section");

function currentSectionIndex() {
  const position = window.scrollY + 120;
  let index = 0;
  sections.forEach(function (section, i) {
    if (section.offsetTop <= position) index = i;
  });
  return index;
}

$("#nextBtn").addEventListener("click", function () {
  const next = Math.min(currentSectionIndex() + 1, sections.length - 1);
  sections[next].scrollIntoView({ behavior: "smooth" });
});

$("#prevBtn").addEventListener("click", function () {
  const current = currentSectionIndex();
  if (current > 0) {
    sections[current - 1].scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

// back-to-top & move down //


// Carts Basket Counter //
let cartCount = 0;

function showCartCount() {
  $$("[data-count]").forEach(function (badge) {
    badge.textContent = cartCount;
  });
}

// Other scripts can call these: cartAdd() and cartRemove()
window.cartAdd = function () {
  cartCount++;
  showCartCount();
};

window.cartRemove = function () {
  cartCount = Math.max(0, cartCount - 1);
  showCartCount();
};

// Every button with data-add adds one item
$$("[data-add]").forEach(function (button) {
  button.addEventListener("click", window.cartAdd);
});

// Carts Basket Counter close //

// contact us form (sent by a PHP script, set in assets/configs/site.js) //
const CONTACT_URL = SITE.contactEndpoint || "assets/php/contact.php";
const CONTACT_EMAIL = SITE.contactEmail;
const contactForm = document.getElementById("contactForm");
const contactMsg = document.getElementById("contactMsg");

contactForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    contactMsg.textContent = "Something went wrong. Please check your details and try again.";
    return;
  }

  const btn = contactForm.querySelector("button[type=submit]");
  const label = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
  contactMsg.textContent = "";

  try {
    const res = await fetch(CONTACT_URL, { method: "POST", body: new FormData(contactForm) });
    const data = await res.json().catch(function () { return {}; });

    if (res.ok && data.ok) {
      contactMsg.textContent = "Thank you! Your message has been sent. We will reply as soon as we can.";
      contactForm.reset();
    } else {
      contactMsg.textContent = data.error || "Your message could not be sent. Please try again.";
    }
  } catch (err) {
    contactMsg.textContent = "Could not reach the server. Please try again, or email " + CONTACT_EMAIL + ".";
  }

  btn.disabled = false;
  btn.innerHTML = label;
});
// contact us form close //

// newsletter subscribe //
const newsForm = document.getElementById("newsForm");
const newsMsg = document.getElementById("newsMsg");

newsForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("newsEmail").value.trim();

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    newsMsg.textContent = "Please enter a valid email address.";
    return;
  }

  // opens the visitor's email app with the request ready to send
  const link =
    "mailto:" + CONTACT_EMAIL +
    "?subject=" + encodeURIComponent("Newsletter subscription") +
    "&body=" + encodeURIComponent("Please add " + email + " to the G-Sneakers newsletter.");

  newsMsg.textContent = "Almost done! Your email app will open so you can send your request.";
  newsForm.reset();
  window.location.href = link;
});
// newsletter subscribe close //

// images & codes manuplate not to use //
["contextmenu", "dragstart"].forEach(function (eventName) {
  document.addEventListener(eventName, function (e) {
    if (!e.target.closest("input, textarea")) e.preventDefault();
  });
});
// images & codes manuplate not to use close //


// =====================================================
// PRODUCTS + CART + CHECKOUT (products JSON loads from json/products.json)
// =====================================================
/* =====================================================
   PRODUCTS + CART + CHECKOUT  (functions only)
   - Products come from json/products.json (needs localhost or a
     real web host). If the JSON cannot be read, a backup list inside
     this file is used so the shop still works.
   - Wrapped so it never clashes with main.js and any error
     here can never stop your page loader or other scripts.
   - Opens from every button with data-open="cart" and
     updates every badge with data-count.
   ===================================================== */
(function () {
  'use strict';


  /* =====================================================
     1. SETTINGS (now in js/config/)
     ===================================================== */
  // every setting comes from js/config/shop.js and js/config/checkout.js
  const CONFIG = Object.assign({}, GS.shop, GS.checkout);

  const BRAND_ICONS = CONFIG.brandIcons || {};
  const CATS = CONFIG.categories || ['all'];
  const CAT_ICONS = CONFIG.categoryIcons || {};


  /* =====================================================
     3. HELPERS
     ===================================================== */
  const ROOT = document.getElementById('products');

  if (!ROOT) {
    console.warn('products.js: the section with id="products" was not found.');
    return;
  }

  const $ = s => ROOT.querySelector(s);

  const money = n => CONFIG.currency + Number(n).toLocaleString();

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const store = {
    get(k, d) {
      try { return JSON.parse(localStorage.getItem(k)) ?? d; }
      catch { return d; }
    },
    set(k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); }
      catch {}
    }
  };

  const rand6 = () => String(Math.floor(100000 + Math.random() * 900000));

  // adds the photo folder unless the link is already full
  const imgSrc = f => /^(https?:|data:|\/|\.\/|img\/|assets\/)/.test(f) ? f : CONFIG.imageBase + f;

  // brand logo pictures (assets/img/brands/<brand>.png, set in shop.js)
  const BRAND_BASE = CONFIG.brandImageBase || 'assets/img/brands/';
  const BRAND_IMGS = CONFIG.brandImages || {};
  // colour names (set in shop.js). Unknown hex codes get the nearest known name.
  const COLOR_NAMES = CONFIG.colorNames || {};
  const hexRgb = h => {
    const x = String(h).replace('#', '');
    const f = x.length === 3 ? x.split('').map(c => c + c).join('') : x;
    return [0, 2, 4].map(i => parseInt(f.slice(i, i + 2), 16) || 0);
  };
  const colorName = hex => {
    const key = String(hex).toLowerCase();
    if (COLOR_NAMES[key]) return COLOR_NAMES[key];
    const [r, g, b] = hexRgb(key);
    let best = key, bd = Infinity;
    Object.keys(COLOR_NAMES).forEach(k => {
      const [r2, g2, b2] = hexRgb(k);
      const d = (r - r2) ** 2 + (g - g2) ** 2 + (b - b2) ** 2;
      if (d < bd) { bd = d; best = COLOR_NAMES[k]; }
    });
    return best;
  };

  const brandSrc = b => BRAND_BASE + (BRAND_IMGS[b] || (b + '.png'));
  const brandImg = (b, cls) =>
    `<img class="${cls}" src="${esc(brandSrc(b))}" alt="${esc(b)}" title="${esc(b)}" ` +
    `onerror="this.replaceWith(document.createTextNode(this.alt))">`;


  /* =====================================================
     4. STATE
     ===================================================== */
  let products = [];

  const normalize = list => list.map(p => ({
    ...p,
    brand: String(p.brand || '').toLowerCase(),
    category: String(p.category || 'mens').toLowerCase(),
    colors: p.colors?.length ? p.colors : ['#cccccc'],
    sizes: (p.sizes?.length ? p.sizes : ['One size']).map(String),
    images: p.images?.length ? p.images : ['missing.jpg'],
    rating: Number(p.rating) || 0,
    description: p.description || ''
  }));

  let cart = store.get('cart', []);
  let likes = store.get('likes', []);
  let shown = CONFIG.perPage;
  let F = { cat: 'all', q: '', brand: '', color: '', size: '', sort: '' };
  let order = { step: 0, info: {}, code: '', ref: '', snap: [], snapTotal: 0 };


  /* =====================================================
     5. PLACEHOLDER PICTURE (used when a photo is missing)
     ===================================================== */
  function placeholder(brand, name, n, color) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="${color}"/>
      <rect width="400" height="400" fill="#fff" opacity=".6"/>
      <circle cx="200" cy="160" r="70" fill="${color}" stroke="#14181f" stroke-opacity=".25" stroke-width="3"/>
      <text x="200" y="285" font-family="Arial" font-size="26" font-weight="700" text-anchor="middle" fill="#14181f">${esc(name)}</text>
      <text x="200" y="318" font-family="Arial" font-size="18" text-anchor="middle" fill="#555">${esc(brand)} - photo ${n + 1}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // runs when any product photo fails to load
  window.shopImgFail = function (im) {
    if (!im.dataset.ph || im.dataset.done) return;
    const [b, n, i, c] = im.dataset.ph.split('|');
    im.dataset.done = '1';
    im.src = placeholder(b, n, +i, c);
  };

  const phAttr = (p, i, color) =>
    `data-ph="${esc([p.brand, p.name, i, color].join('|'))}" onerror="shopImgFail(this)"`;


  /* =====================================================
     6. SETUP
     ===================================================== */
  function init() {
    buildCategory();

    const uniq = k => [...new Set(products.flatMap(p => [].concat(p[k])))];

    const fill = (id, label, arr) => {
      $(id).innerHTML = `<option value="">${label}</option>` +
        arr.map(v => `<option>${esc(v)}</option>`).join('');
    };

    fill('#shopBrand', 'All brands', uniq('brand'));
    buildBrandDropdown(uniq('brand'));
    $('#shopColor').innerHTML = '<option value="">All colors</option>' +
      uniq('colors').map(c => `<option value="${esc(c)}">${esc(colorName(c))}</option>`).join('');
    fill('#shopSize', 'All sizes', uniq('sizes'));

    $('#shopBrands').innerHTML = uniq('brand').map(b =>
      `<button class="chip chip-logo" data-b="${esc(b)}" aria-label="${esc(b)}">${brandImg(b, 'b-logo')}</button>`
    ).join('');

    // search box: black X appears when there is text and clears it
    const syncSearch = () => {
      const has = !!$('#shopQ').value;
      $('#shopQClear').hidden = !has;
      $('#shopQIcon').hidden = has;
    };
    $('#shopQ').oninput = e => { F.q = e.target.value.toLowerCase().trim(); syncSearch(); render(); };
    $('#shopQClear').onclick = () => {
      $('#shopQ').value = '';
      F.q = '';
      syncSearch();
      render();
      $('#shopQ').focus();
    };
    $('#shopFilterBtn').onclick = () => { $('#shopFilters').hidden = !$('#shopFilters').hidden; };

    [['#shopBrand', 'brand'], ['#shopColor', 'color'], ['#shopSize', 'size'], ['#shopSort', 'sort']]
      .forEach(([id, k]) => {
        $(id).onchange = e => { F[k] = e.target.value; render(); };
      });

    $('#shopClear').onclick = () => {
      F = { cat: 'all', q: '', brand: '', color: '', size: '', sort: '' };
      ['#shopBrand', '#shopColor', '#shopSize', '#shopSort', '#shopQ'].forEach(i => { $(i).value = ''; });
      setCategory('all');
      setBrandUI('');
      syncSearch();
      render();
    };

    $('#shopBrands').onclick = e => {
      const b = e.target.closest('.chip');
      if (!b) return;
      F.brand = F.brand === b.dataset.b ? '' : b.dataset.b;
      $('#shopBrand').value = F.brand;
      setBrandUI(F.brand);
      render();
    };

    $('#shopGrid').onclick = gridClick;
    $('#shopMore').onclick = () => { shown += CONFIG.perPage; render(true); };
    $('#shopClose').onclick = closeModal;
    $('#shopOverlay').onclick = e => { if (e.target.id === 'shopOverlay') closeModal(); };
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

    count();
    render();
  }


  /* ---- brand dropdown with logos (replaces the plain brand select) ---- */
  function buildBrandDropdown(brands) {
    const sel = $('#shopBrand');
    sel.hidden = true;

    const box = document.createElement('div');
    box.className = 'cat brand-dd';
    box.innerHTML = `
      <button type="button" class="cat-btn" id="shopBrandBtn" aria-haspopup="listbox" aria-expanded="false">
        <strong class="bl" id="shopBrandCur">All brands</strong>
        <i class="fa-solid fa-chevron-down cat-arrow"></i>
      </button>
      <ul class="cat-list" id="shopBrandList" role="listbox" hidden>
        <li role="option" data-brand="" class="on"><strong class="bl">All brands</strong></li>
        ${brands.map(b => `<li role="option" data-brand="${esc(b)}">${brandImg(b, 'b-logo')}</li>`).join('')}
      </ul>`;
    sel.parentNode.insertBefore(box, sel);

    const btn = box.querySelector('#shopBrandBtn');
    const list = box.querySelector('#shopBrandList');
    const toggle = open => { list.hidden = !open; btn.setAttribute('aria-expanded', open); };

    btn.onclick = e => { e.preventDefault(); e.stopPropagation(); toggle(list.hidden); };

    list.onclick = e => {
      e.preventDefault();                       // stops the <label> re-clicking the button
      const li = e.target.closest('[data-brand]');
      if (!li) return;
      F.brand = li.dataset.brand;
      sel.value = F.brand;
      setBrandUI(F.brand);
      toggle(false);
      render();
    };

    document.addEventListener('click', e => { if (!box.contains(e.target)) toggle(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  }

  function setBrandUI(b) {
    const cur = $('#shopBrandCur');
    if (cur) cur.innerHTML = b ? brandImg(b, 'b-logo') : 'All brands';
    ROOT.querySelectorAll('#shopBrandList li').forEach(li => {
      li.classList.toggle('on', li.dataset.brand === b);
    });
  }


  /* ---- category dropdown with icons (built here, no HTML change needed) ---- */
  function buildCategory() {
    const sel = $('#shopCat');
    sel.hidden = true;                 // the plain select is replaced by the icon dropdown

    const box = document.createElement('div');
    box.className = 'cat';
    box.innerHTML = `
      <button type="button" class="cat-btn" id="shopCatBtn" aria-haspopup="listbox" aria-expanded="false">
        <i class="fa-solid fa-${CAT_ICONS.all}" id="shopCatIcon"></i>
        <span id="shopCatLabel">All</span>
        <i class="fa-solid fa-chevron-down cat-arrow"></i>
      </button>
      <ul class="cat-list" id="shopCatList" role="listbox" hidden>
        ${CATS.map(c => `
          <li role="option" data-cat="${c}" class="${c === 'all' ? 'on' : ''}">
            <i class="fa-solid fa-${CAT_ICONS[c] || 'tag'}"></i>
            <span>${c[0].toUpperCase() + c.slice(1)}</span>
          </li>`).join('')}
      </ul>`;
    sel.parentNode.insertBefore(box, sel);

    const btn = box.querySelector('#shopCatBtn');
    const list = box.querySelector('#shopCatList');

    const toggle = open => {
      list.hidden = !open;
      btn.setAttribute('aria-expanded', open);
    };

    btn.onclick = e => { e.stopPropagation(); toggle(list.hidden); };

    list.onclick = e => {
      const li = e.target.closest('[data-cat]');
      if (!li) return;
      setCategory(li.dataset.cat);
      toggle(false);
      render();
    };

    document.addEventListener('click', e => { if (!box.contains(e.target)) toggle(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  }

  function setCategory(c) {
    F.cat = c;
    const label = c[0].toUpperCase() + c.slice(1);
    const l = $('#shopCatLabel');
    const ic = $('#shopCatIcon');
    if (l) l.textContent = label;
    if (ic) ic.className = 'fa-solid fa-' + (CAT_ICONS[c] || 'tag');
    ROOT.querySelectorAll('#shopCatList li').forEach(li => {
      li.classList.toggle('on', li.dataset.cat === c);
    });
  }


  /* =====================================================
     7. PRODUCT LIST
     ===================================================== */
  function filtered() {
    const list = products.filter(p =>
      (F.cat === 'all' || p.category === F.cat) &&
      (!F.q || (p.name + ' ' + p.brand + ' ' + p.category).toLowerCase().includes(F.q)) &&
      (!F.brand || p.brand === F.brand) &&
      (!F.color || p.colors.includes(F.color)) &&
      (!F.size || p.sizes.includes(F.size))
    );

    const by = {
      az:   (a, b) => a.name.localeCompare(b.name),
      za:   (a, b) => b.name.localeCompare(a.name),
      low:  (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price
    }[F.sort];

    if (by) list.sort(by);
    return list;
  }

  function render(keep) {
    if (!keep) shown = CONFIG.perPage;

    ROOT.querySelectorAll('.chip').forEach(b => {
      b.classList.toggle('on', b.dataset.b === F.brand);
    });

    const list = filtered();

    $('#shopGrid').innerHTML = list.length
      ? list.slice(0, shown).map(card).join('')
      : '<p class="msg">No products match. Try clearing your filters.</p>';

    const left = list.length - shown;
    $('#shopMore').hidden = left <= 0;
    $('#shopMore').textContent = `View more products (${Math.max(left, 0)} left)`;
  }

  function stars(r) {
    return [1, 2, 3, 4, 5].map(i => {
      const type = r >= i ? 'solid fa-star'
        : r >= i - 0.5 ? 'solid fa-star-half-stroke'
        : 'regular fa-star';
      return `<i class="fa-${type}"></i>`;
    }).join('');
  }

  function card(p) {
    const many = p.images.length > 1;
    const liked = likes.includes(p.id);
    const c0 = p.colors[0];

    return `
    <article class="card" data-id="${p.id}" data-i="0" data-c="${esc(c0)}" data-q="1">

      <div class="media">
        <img src="${esc(imgSrc(p.images[0]))}" alt="${esc(p.name)}" loading="lazy" ${phAttr(p, 0, c0)}>

        ${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ''}

        <button class="fab like ${liked ? 'on' : ''}" data-a="like" aria-label="Like">
          <i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i>
        </button>

        ${many ? `
          <button class="fab chev prev" data-a="prev" aria-label="Previous image">
            <i class="fa-solid fa-chevron-left"></i>
          </button>
          <button class="fab chev next" data-a="next" aria-label="Next image">
            <i class="fa-solid fa-chevron-right"></i>
          </button>
          <div class="dots">${p.images.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
        ` : ''}

        <button class="fab share" data-a="share" aria-label="Share">
          <i class="fa-solid fa-share-nodes"></i>
        </button>
      </div>

      <div class="meta">
        <span class="brand-tag">${brandImg(p.brand, 'b-logo')}</span>
        <span class="stars">${stars(p.rating)}</span>
      </div>

      <h3>${esc(p.name)}</h3>
      <p class="desc">${esc(p.description)}</p>

      <div class="price">
        ${money(p.price)}${p.oldPrice ? `<span class="old">${money(p.oldPrice)}</span>` : ''}
      </div>

      <div class="opts">
        <div class="swatches">
          ${p.colors.map((c, i) => `
            <button class="sw ${i ? '' : 'on'}" data-a="color" data-c="${esc(c)}"
              style="background:${esc(c)}" aria-label="${esc(colorName(c))}" title="${esc(colorName(c))}"></button>
          `).join('')}
        </div>

        <select class="sz" aria-label="Size">
          ${p.sizes.map(s => `<option>${esc(s)}</option>`).join('')}
        </select>

        <div class="qty">
          <button data-a="dec" aria-label="Less">−</button>
          <span>1</span>
          <button data-a="inc" aria-label="More">+</button>
        </div>
      </div>

      <button class="add" data-a="add">
        <i class="fa-solid fa-cart-plus"></i> Add to cart
      </button>

    </article>`;
  }

  function setImage(c, p) {
    const im = c.querySelector('.media img');
    const i = +c.dataset.i;
    delete im.dataset.done;
    im.dataset.ph = [p.brand, p.name, i, c.dataset.c].join('|');
    im.src = imgSrc(p.images[i]);
    c.querySelectorAll('.dots i').forEach((d, k) => d.classList.toggle('on', k === i));
  }

  function gridClick(e) {
    const b = e.target.closest('[data-a]');
    if (!b) return;

    const c = b.closest('.card');
    if (!c) return;

    const p = products.find(x => x.id == c.dataset.id);
    const a = b.dataset.a;
    if (!p) return;

    if (a === 'prev' || a === 'next') {
      const n = p.images.length;
      c.dataset.i = (+c.dataset.i + (a === 'next' ? 1 : -1) + n) % n;
      setImage(c, p);
    }

    if (a === 'color') {
      c.dataset.c = b.dataset.c;
      c.querySelectorAll('.sw').forEach(s => s.classList.toggle('on', s === b));
      setImage(c, p);
    }

    if (a === 'inc' || a === 'dec') {
      c.dataset.q = Math.max(1, +c.dataset.q + (a === 'inc' ? 1 : -1));
      c.querySelector('.qty span').textContent = c.dataset.q;
    }

    if (a === 'like') {
      likes = likes.includes(p.id) ? likes.filter(i => i !== p.id) : [...likes, p.id];
      store.set('likes', likes);
      const on = likes.includes(p.id);
      b.classList.toggle('on', on);
      b.innerHTML = `<i class="fa-${on ? 'solid' : 'regular'} fa-heart"></i>`;
    }

    if (a === 'share') {
      const d = { title: p.name, text: `${p.name} - ${money(p.price)}`, url: location.href };
      if (navigator.share) navigator.share(d).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(d.url).then(
        () => toast('Link copied'),
        () => toast('Could not copy link')
      );
      else toast('Sharing is not supported here');
    }

    if (a === 'add') {
      const size = c.querySelector('.sz').value;
      const color = c.dataset.c;
      const qty = +c.dataset.q;
      const k = `${p.id}|${color}|${size}`;
      const ex = cart.find(x => x.k === k);

      if (ex) ex.qty += qty;
      else cart.push({ k, id: p.id, color, size, qty });

      save();
      toast(`${p.name} added to cart`);
    }
  }


  /* =====================================================
     8. CART
     ===================================================== */
  const save = () => { store.set('cart', cart); count(); };
  const line = x => ({ ...x, p: products.find(p => p.id == x.id) });
  const total = () => cart.reduce((s, x) => s + line(x).p.price * x.qty, 0);

  // updates every cart badge on your page: <span data-count>
  function count() {
    const n = cart.reduce((s, x) => s + x.qty, 0);
    document.querySelectorAll('[data-count]').forEach(b => { b.textContent = n; });
  }

  function toast(m) {
    const t = $('#shopToast');
    t.textContent = m;
    t.classList.add('show');
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove('show'), CONFIG.toastMs || 2600);
  }

  function openCart() {
    if (!products.length) return;
    order.step = 0;
    $('#shopOverlay').hidden = false;
    document.body.classList.add('shop-lock');
    step();
  }

  function closeModal() {
    $('#shopOverlay').hidden = true;
    document.body.classList.remove('shop-lock');
  }

  // you can also call these from your own code
  window.shopCart = {
    open: openCart,
    close: closeModal,
    count: () => cart.reduce((s, x) => s + x.qty, 0)
  };


  /* =====================================================
     9. CHECKOUT (5 steps)
     ===================================================== */
  // steps and payment methods are set in js/config/checkout.js
  const STEPS = CONFIG.steps || [];
  const LABELS = STEPS.map(s => s.label);
  const SHORT = STEPS.map(s => s.short);
  const STEP_ICONS = STEPS.map(s => s.icon);
  const PAY = CONFIG.paymentMethods || [];

  function step() {
    const m = $('#shopModalBody');
    m.onclick = null;
    const s = order.step;

    const finished = s === LABELS.length - 1;

    const bar = `
      <div class="co-brand"><img src="assets/img/brand.png" alt="G-Sneakers"></div>
      <ol class="stepper ${finished ? 'all-done' : ''}" aria-label="Checkout progress">
        ${LABELS.map((_, i) => {
          const state = (i < s || finished) ? 'done' : i === s ? 'active' : '';
          const icon = state === 'done' ? 'check' : STEP_ICONS[i];
          return `
          <li class="${state}" ${i === s ? 'aria-current="step"' : ''}>
            <span class="st-circle"><i class="fa-solid fa-${icon}"></i></span>
            <span class="st-label">${SHORT[i]}</span>
          </li>`;
        }).join('')}
      </ol>
      <h3>${LABELS[s]}</h3>`;

    /* ---- step 0: cart ---- */
    if (s === 0) {
      if (!cart.length) {
        m.innerHTML = bar + `
          <div class="cart-empty">
            <i class="fa-solid fa-basket-shopping"></i>
            <b>Carts are not added yet</b>
            <p>Your cart is empty. Add something you like.</p>
          </div>`;
        return;
      }

      m.innerHTML = bar + '<div class="cart-list">' + cart.map((x, i) => {
        const L = line(x);
        return `
        <div class="row cart">
          <img src="${esc(imgSrc(L.p.images[0]))}" alt="" ${phAttr(L.p, 0, x.color)}>
          <div class="info">
            <b>${esc(L.p.name)}</b><br>
            Size ${esc(x.size)} <span class="dot" style="background:${esc(x.color)}" title="${esc(colorName(x.color))}"></span> ${esc(colorName(x.color))}<br>
            ${money(L.p.price)}
          </div>
          <div class="qty">
            <button data-i="${i}" data-d="-1" aria-label="Less">−</button>
            <span>${x.qty}</span>
            <button data-i="${i}" data-d="1" aria-label="More">+</button>
          </div>
          <button class="ghost" data-rm="${i}" aria-label="Remove"><i class="fa-solid fa-trash"></i></button>
        </div>`;
      }).join('') + '</div>' + `
        <div class="cart-foot">
          <div class="total"><span>Total</span><span>${money(total())}</span></div>
          <button class="primary full" id="coNext">Continue to shipping</button>
        </div>`;

      m.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;

        if (b.dataset.d) {
          const x = cart[b.dataset.i];
          x.qty += +b.dataset.d;
          if (x.qty < 1) cart.splice(b.dataset.i, 1);
          save();
          step();
        }
        else if (b.dataset.rm) {
          cart.splice(b.dataset.rm, 1);
          save();
          step();
        }
        else if (b.id === 'coNext') {
          order.step = 1;
          step();
        }
      };
    }

    /* ---- step 1: shipping ---- */
    if (s === 1) {
      const i = order.info;

      m.innerHTML = bar + `
        <div class="co-form">
          <input id="coName" placeholder="Full name" value="${esc(i.name)}" autocomplete="name">
          <input id="coEmail" type="email" placeholder="Email address" value="${esc(i.email)}" autocomplete="email">
          <input id="coPhone" type="tel" placeholder="Phone number" value="${esc(i.phone)}" autocomplete="tel">
          <input id="coAddr" placeholder="Delivery address" value="${esc(i.addr)}" autocomplete="street-address">
          <div class="two pair">
            <input id="coCity" placeholder="City" value="${esc(i.city)}">
            <input id="coState" placeholder="State" value="${esc(i.state)}">
          </div>
          <div class="err" id="coErr"></div>
          <div class="two">
            <button class="ghost" id="coBack">Back</button>
            <button class="primary" id="coNext">Send verification code</button>
          </div>
        </div>`;

      $('#coBack').onclick = () => { order.step = 0; step(); };

      $('#coNext').onclick = async () => {
        const g = id => $('#' + id).value.trim();
        const v = {
          name: g('coName'), email: g('coEmail'), phone: g('coPhone'),
          addr: g('coAddr'), city: g('coCity'), state: g('coState')
        };
        const err = t => { $('#coErr').textContent = t; };

        if (Object.values(v).some(x => !x)) return err('Fill in every field.');
        if (!/^\S+@\S+\.\S+$/.test(v.email)) return err('Enter a valid email address.');
        if (v.phone.replace(/\D/g, '').length < 7) return err('Enter a valid phone number.');

        order.info = v;
        order.code = rand6();
        $('#coNext').disabled = true;
        $('#coNext').textContent = 'Sending...';

        await sendMail(v.email, 'Your verification code', `Your code is ${order.code}`);
        order.step = 2;
        step();
      };
    }

    /* ---- step 2: verify email ---- */
    if (s === 2) {
      m.innerHTML = bar + `
        <p>We sent a 6-digit code to <b>${esc(order.info.email)}</b>.</p>
        <div class="co-form">
          <input id="coCode" inputmode="numeric" maxlength="6" placeholder="Enter code" autocomplete="one-time-code">
          <div class="err" id="coErr"></div>
          <div class="two">
            <button class="ghost" id="coResend">Get another code</button>
            <button class="primary" id="coNext">Verify</button>
          </div>
          <button class="ghost full" id="coBack">Change email</button>
        </div>`;

      $('#coBack').onclick = () => { order.step = 1; step(); };

      $('#coResend').onclick = async () => {
        order.code = rand6();
        await sendMail(order.info.email, 'Your verification code', `Your code is ${order.code}`);
        toast('New code sent');
      };

      $('#coNext').onclick = () => {
        if ($('#coCode').value.trim() !== order.code) {
          $('#coErr').textContent = 'That code is not right. Check it or get another.';
          return;
        }
        order.step = 3;
        step();
      };
    }

    /* ---- step 3: payment ---- */
    if (s === 3) {
      const demo = !CONFIG.paystackPublicKey || /x{6,}/i.test(CONFIG.paystackPublicKey);

      m.innerHTML = bar + `
        <div class="total"><span>Amount to pay</span><span>${money(total())}</span></div>
        <p class="pay-title">Pay with</p>
        <div class="pay">
          ${PAY.map(({ name, icon, color }) => `
          <span class="pay-item" style="--pc:${color}">
            <span class="pay-ic"><i class="fa-solid fa-${icon}"></i></span>${name}
          </span>`).join('')}
        </div>
        <p class="note">${demo
          ? 'Demo mode: no real payment is taken. Add your Paystack key in js/config/checkout.js to go live.'
          : 'Card, bank, USSD, QR and transfer are shown on the secure Paystack window.'}</p>
        <div class="two">
          <button class="ghost" id="coBack">Back</button>
          <button class="primary" id="coNext">${demo ? 'Complete demo payment' : 'Pay with Paystack'}</button>
        </div>`;

      $('#coBack').onclick = () => { order.step = 1; step(); };

      $('#coNext').onclick = () => {
        if (!cart.length) return toast('Your cart is empty');

        if (demo) {
          order.ref = 'DEMO-' + Date.now();
          return finish();
        }

        if (!window.PaystackPop) return toast('Paystack could not load. Check your connection.');

        window.PaystackPop.setup({
          key: CONFIG.paystackPublicKey,
          email: order.info.email,
          amount: total() * 100,
          currency: 'NGN',
          metadata: { name: order.info.name, phone: order.info.phone, address: order.info.addr },
          callback: r => { order.ref = r.reference; finish(); },
          onClose: () => toast('Payment window closed')
        }).openIframe();
      };
    }

    /* ---- step 4: done ---- */
    if (s === 4) {
      m.innerHTML = bar + `
        <div class="center">
          <div class="ok"><i class="fa-solid fa-circle-check"></i></div>
          <h3>Payment received</h3>
          <p>Reference <b>${esc(order.ref)}</b><br>A receipt was sent to ${esc(order.info.email)}.</p>
        </div>
        <button class="primary full" id="coNext">Keep shopping</button>`;

      $('#coNext').onclick = () => {
        closeModal();
        order = { step: 0, info: {}, code: '', ref: '', snap: [], snapTotal: 0 };
      };
    }
  }

  async function finish() {
    order.snap = cart.map(x => {
      const L = line(x);
      return `${L.p.name} (${colorName(x.color)}, size ${x.size}) × ${x.qty} = ${money(L.p.price * x.qty)}`;
    });
    order.snapTotal = total();

    const body =
      `Order ${order.ref}\n` +
      `Customer: ${order.info.name}, ${order.info.phone}\n` +
      `Address: ${order.info.addr}, ${order.info.city}, ${order.info.state}\n\n` +
      `${order.snap.join('\n')}\n\n` +
      `Total: ${money(order.snapTotal)}`;

    cart = [];
    save();
    order.step = 4;
    step();   // show success first, emails go out in the background

    sendMail(order.info.email, 'Your receipt', body);
    sendMail(CONFIG.adminEmail, 'New order ' + order.ref, body);
  }

  async function sendMail(to, subject, message) {
    const E = CONFIG.emailjs;

    if (!E.publicKey || !window.emailjs) {
      console.log('[DEMO email]', to, subject, message);
      if (subject.includes('code')) toast('Demo mode - your code is ' + order.code);
      return;
    }

    try {
      await window.emailjs.send(E.serviceId, E.templateId,
        { to_email: to, subject, message },
        { publicKey: E.publicKey });
    } catch {
      toast('Email could not be sent');
    }
  }


  /* =====================================================
     9b. BACKUP PRODUCT LIST  (lives in js/config/products-backup.js)
     ===================================================== */
  const BACKUP = window.GS_PRODUCTS_BACKUP || [];


  /* =====================================================
     10. LOAD PRODUCTS, THEN START
     ===================================================== */
  function showError(text) {
    const g = $('#shopGrid');
    if (g) g.innerHTML = `<p class="msg">${text}</p>`;
  }

  async function loadData() {
    // 1) products.json (the browser only allows this on localhost or a real web host)
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        const r = await fetch(CONFIG.jsonUrl, { cache: 'no-cache' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const list = await r.json();
        if (Array.isArray(list) && list.length) return list;
      } catch (err) {
        console.warn('products.js: could not read ' + CONFIG.jsonUrl + ', using the backup list.', err);
      }
    }

    // 2) backup list inside this file (works when the page is opened by double-click)
    return BACKUP;
  }

  const ready = loadData()
    .then(list => {
      products = normalize(list);
      cart = cart.filter(x => products.some(p => p.id == x.id));
      init();
    })
    .catch(err => {
      console.error('products.js:', err);
      showError('Products could not load. Please refresh the page.');
    });

  // Every cart button on your page (navbar + fixed bottom-left basket) works
  // straight away through one listener. If the products are still loading,
  // the cart opens as soon as they are ready.
  document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('[data-open="cart"]');
    if (!btn) return;
    e.preventDefault();
    ready.then(openCart);
  });

  // show the saved cart number in every badge immediately
  count();

})();


// =====================================================
// INFO POPUPS: Help & Support, FAQs, Terms, Privacy
// Each page has its own JSON file in its own folder (paths are set in js/config/site.js):
//   json/help/help.json      json/faqs/faqs.json
//   json/privacy/privacy.json  json/terms/terms.json
// Any element with data-info="help | faqs | privacy | terms" opens its popup.
// =====================================================
(function () {
  'use strict';

  const overlay = document.getElementById('infoOverlay');
  if (!overlay) return;

  const body = document.getElementById('infoBody');
  const closeBtn = document.getElementById('infoClose');

  // where each page's content lives (set in js/config/site.js)
  const PAGE_FILES = SITE.infoPages || {};

  const cache = {};
  let lastFocus = null;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const paragraphs = t => [].concat(t || []).map(p => `<p>${esc(p)}</p>`).join('');

  function load(key) {
    const url = PAGE_FILES[key];
    if (!url) return Promise.reject(new Error('Unknown page: ' + key));
    if (!cache[key]) {
      cache[key] = fetch(url, { cache: 'no-cache' })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + url); return r.json(); })
        .catch(err => { delete cache[key]; throw err; });
    }
    return cache[key];
  }

  function render(page) {
    const links = (page.links || []).map(l => {
      const out = /^https?:/.test(l.href);
      return `<a class="info-link" href="${esc(l.href)}"${out ? ' target="_blank" rel="noopener"' : ''}>
        <i class="${esc(l.icon || 'fa-solid fa-link')}"></i>${esc(l.label)}</a>`;
    }).join('');

    const sections = (page.sections || []).map(s => `
      <div class="info-sec">
        ${s.heading ? `<h4>${esc(s.heading)}</h4>` : ''}
        ${paragraphs(s.text)}
        ${s.list ? `<ul>${s.list.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
      </div>`).join('');

    const faqs = (page.faqs || []).map(f => `
      <details class="faq">
        <summary>${esc(f.q)}</summary>
        <p>${esc(f.a)}</p>
      </details>`).join('');

    body.innerHTML = `
      <h3 id="infoTitle">${esc(page.title)}</h3>
      ${page.updated ? `<p class="info-updated">${esc(page.updated)}</p>` : ''}
      ${page.intro ? `<p class="info-intro">${esc(page.intro)}</p>` : ''}
      ${links ? `<div class="info-links">${links}</div>` : ''}
      ${sections}
      ${faqs}`;
  }

  function open(key) {
    lastFocus = document.activeElement;
    body.scrollTop = 0;
    body.innerHTML = '<p class="info-msg" id="infoTitle">Loading...</p>';
    overlay.hidden = false;
    document.body.classList.add('info-lock');
    closeBtn.focus();

    load(key)
      .then(render)
      .catch(err => {
        console.warn('info popup:', err);
        const local = location.protocol === 'file:';
        body.innerHTML = '<p class="info-msg" id="infoTitle">' + (local
          ? 'The page text loads from its JSON file, so open the site through a local server (for example VS Code Live Server) or your host, not by double-clicking index.html.'
          : 'This page could not load. Please refresh, or email contact@gsneakers.com and we will help.') +
          '</p>';
      });
  }

  function close() {
    overlay.hidden = true;
    document.body.classList.remove('info-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-info]');
    if (!trigger) return;
    e.preventDefault();
    open(trigger.dataset.info);
  });

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !overlay.hidden) close();
  });
})();
