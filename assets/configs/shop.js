/* =====================================================
   SHOP SETTINGS  (edit this file to change the shop)
   ===================================================== */
window.GS_CONFIG = window.GS_CONFIG || {};

window.GS_CONFIG.shop = {

  currency: "₦",                 // shown before every price
  jsonUrl: "assets/data/products.json",      // where your products file is
  perPage: 6,                         // cards shown first, and added per "View more" click
  imageBase: "assets/img/sneakers/",  // folder that holds the product photos
  toastMs: 2600,                      // how long small messages ("added to cart") stay

  // Category buttons, in this order (names must match "category" in products.json)
  categories: ["all", "mens", "womens", "teenage", "children", "kids"],

  // Icon of each category (Font Awesome solid icon names, without "fa-")
  categoryIcons: {
    all: "border-all",
    mens: "person",
    womens: "person-dress",
    teenage: "user-group",
    children: "child",
    kids: "children"
  },

  // Brand logos (used on the cards and in the brand filter).
  // File = brandImageBase + <brand>.png, unless the brand is listed in brandImages.
  brandImageBase: "assets/img/brands/",
  brandImages: { balenciaga: "balansiaga.png" },

  // Colour names shown in the colour filter, on swatches and in the cart.
  // Any hex code not listed here gets the nearest name from this list.
  colorNames: {
    "#111111": "Black",   "#ffffff": "White",  "#b3261e": "Red",
    "#2447ff": "Blue",    "#1b2a4a": "Navy",   "#9aa0a6": "Grey",
    "#d9b9a8": "Sand",    "#6b7a5a": "Olive",  "#e0b100": "Yellow",
    "#f4a6b7": "Pink",    "#2e7d32": "Green",  "#ff5a36": "Orange",
    "#6b4a3a": "Brown",   "#e8dfd0": "Cream",  "#1f7a7a": "Teal"
  },

  // Icon of each brand (only used if a logo is not found)
  brandIcons: {
    gucci: "gem", balenciaga: "layer-group", puma: "paw", adidas: "mountain",
    nike: "check", supreme: "fire", armani: "feather", dior: "ring",
    converse: "circle-dot", vans: "skull"
  }
};
