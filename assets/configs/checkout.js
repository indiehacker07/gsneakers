/* =====================================================
   CHECKOUT SETTINGS  (edit this file for orders, emails and payment)
   ===================================================== */
window.GS_CONFIG = window.GS_CONFIG || {};

window.GS_CONFIG.checkout = {

  // Where a copy of every new order is sent
  adminEmail: "huxaiphasalihuushama@gmail.com",

  // Paste your key from paystack.com: pk_test_... or pk_live_...
  // Empty = demo payment (no real money is taken)
  paystackPublicKey: "",

  // Sends the verification code and receipt emails (emailjs.com).
  // Leave empty for demo mode: the code is shown on screen instead.
  emailjs: {
    publicKey: "",
    serviceId: "",
    templateId: ""
  },

  // The five checkout steps shown in the circle row (icons are Font Awesome solid names)
  steps: [
    { label: "",    short: "Cart",     icon: "basket-shopping" },
    { label: "",     short: "Shipping", icon: "truck-fast" },
    { label: "", short: "Verify",   icon: "envelope-circle-check" },
    { label: "",      short: "Payment",  icon: "credit-card" },
    { label: "",         short: "Done",     icon: "circle-check" }
  ],

  // Payment methods shown on the payment step: name, icon and colour of each
  paymentMethods: [
    { name: "Card",     icon: "credit-card",         color: "#2447ff" },
    { name: "Bank",     icon: "building-columns",    color: "#1f8f5f" },
    { name: "USSD",     icon: "hashtag",             color: "#e07b00" },
    { name: "QR code",  icon: "qrcode",              color: "#7a3cff" },
    { name: "Transfer", icon: "money-bill-transfer", color: "#0f9fb0" }
  ]
};
