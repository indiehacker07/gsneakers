/* =====================================================
   SITE SETTINGS  (edit this file to change the site)
   ===================================================== */
window.GS_CONFIG = window.GS_CONFIG || {};

window.GS_CONFIG.site = {

  // Contact form: sent by this PHP script (it needs a host with PHP, see assets/php/contact.php)
  contactEndpoint: "assets/php/contact.php",

  // Shown in messages, and used by the newsletter box (opens the visitor's email app)
  contactEmail: "contact@gsneakers.com",

  // Page loader (milliseconds)
  loader: {
    minShowMs: 500,    // how long it stays after the page has loaded
    maxWaitMs: 4000    // it always disappears after this, even if something is slow
  },

  // The sentence under the testimonial faces
  testimonials: {
    texts: [
      "Loved by over 32,000 users",
      "Simple, fast and easy to use",
      "Best decision I made this year"
    ],
    intervalMs: 2500,  // time between sentences
    fadeMs: 400        // fade time
  },

  // Scroll animations (AOS options, see https://michalsnik.github.io/aos/). {} = defaults
  aos: {},

  // Popups opened from the footer. The text of each one is in its own JSON file.
  // To add a page: add a line here and give any link data-info="name"
  infoPages: {
    help:    "assets/data/help.json",
    faqs:    "assets/data/faqs.json",
    privacy: "assets/data/privacy.json",
    terms:   "assets/data/terms.json"
  }
};
