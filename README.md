<div align="center">

# 👟 G-SNEAKER

### Every step is a statement.

An online sneaker store with a live product catalogue, multi-step checkout, email confirmation and secure payment.

![Status](https://img.shields.io/badge/status-final%20year%20project-2b50ff)
![Frontend](https://img.shields.io/badge/frontend-HTML%20%7C%20CSS%20%7C%20JS-16181d)
![Backend](https://img.shields.io/badge/backend-Node.js%20%7C%20Express-1f8f5f)
![Payments](https://img.shields.io/badge/payments-Paystack-0ba4db)

</div>

---

## 📌 Project Information

| | |
|---|---|
| **Project title** | G-Sneaker: Online Sneaker Store |
| **Project type** | Final year project (client work) |
| **Developer** | HUZAIFA Salihu Ushama, also known as **Huxaipha** / **indiehacker07** |
| **Role** | Frontend web developer |
| **Clients** | [Client 1 name], [Client 2 name], [Client 3 name] |
| **Date** | November 2026 |
| **Version** | 1.0 |

---

## 📖 Description

G-Sneaker is a modern online store where customers can find authentic sneakers from popular brands in one place. It was built as a final year project for three students, and covers the full shopping journey: browsing, choosing, paying and receiving a receipt.

**What a customer can do**

- Browse a large catalogue of sneakers from 10 brands, shown 10 at a time with a **See more** button.
- Search by brand or style, filter by category (Men, Women, Child, Kid, Teen, Others) and brand, and sort by newest, price or name.
- View each pair from the front, left and right, pick a colour, a size and a quantity, and see the stock left.
- Like and share products.
- Add items to a cart and check out in five steps: **Cart → Shipping → Confirm email → Payment → Done**.
- Confirm their email with a one-time code before paying.
- Pay by card or bank transfer through Paystack.
- Receive a receipt by email with the product images and order details.

**What the store owner can do**

- Receive an email copy of every paid order, with customer details, items and images.
- Add, edit or remove products by editing a Google Sheet. No code changes are needed.
- Store and manage product photos on Cloudinary.

---

## 🛠️ Technologies Used

| Area | Tools |
|---|---|
| **Frontend** | HTML5, CSS3, JavaScript (vanilla), Font Awesome 6 |
| **Backend** | Node.js, Express |
| **Product data** | Google Sheets API |
| **Image hosting** | Cloudinary |
| **Payments** | Paystack (card and bank transfer) |
| **Emails** | Nodemailer with Gmail SMTP |
| **Other** | Browser localStorage for the cart, HMAC-signed email tokens |

---

## 📁 Project Structure

```
G-Sneaker/
├── products.html     # Products section, product cards and cart/checkout overlay
├── server.js         # Backend: products, email codes, payments, receipts
├── .env              # Private keys (create this yourself, never share it)
├── package.json
├── README.md
└── README.txt
```

---

## 🚀 How to Run

**1. Install the backend**

```bash
npm init -y
npm i express cors nodemailer dotenv
```

**2. Create a `.env` file** with your keys. The full list is at the top of `server.js`.

**3. Start the server**

```bash
node server.js
```

**4. Connect the frontend.** In `products.html`, set your server address:

```js
const API = "https://your-server-address";
```

**Demo mode:** leave `API` empty to test the whole site with sample data. The email code is `123456` and payment is simulated.

---

## 🔐 Security Notes

- Prices are recalculated on the server, so they cannot be changed in the browser.
- Payments are verified with Paystack before any receipt is sent.
- Card details are never stored on this site.
- Never upload your `.env` file to GitHub or share it with anyone.

---

## 🗺️ Roadmap

- [ ] Reduce stock automatically after each sale
- [ ] Save orders to a Google Sheet or database
- [ ] Gift card payments
- [ ] Admin dashboard
- [ ] Order tracking page

---

## 👨‍💻 About the Developer

**HUZAIFA Salihu Ushama**, known online as **Huxaipha** and **indiehacker07**, is a frontend web developer who builds clean, fast and practical websites for students, small businesses and startups.

**Open for new projects.** Reach out with your idea and let's build it.

---

## 📬 Contact

| | |
|---|---|
| 📧 **Email** | [your-email@example.com](mailto:your-email@example.com) |
| 📱 **Phone / WhatsApp** | +234 XXX XXX XXXX |
| 🌍 **Location** | Nigeria |

**Find me online**

[![GitHub](https://img.shields.io/badge/GitHub-indiehacker07-181717?logo=github&logoColor=white)](https://github.com/YOUR-USERNAME)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Huzaifa-0A66C2?logo=linkedin&logoColor=white)](https://linkedin.com/in/YOUR-USERNAME)
[![X](https://img.shields.io/badge/X-@YOUR--HANDLE-000000?logo=x&logoColor=white)](https://x.com/YOUR-HANDLE)
[![Instagram](https://img.shields.io/badge/Instagram-@YOUR--HANDLE-E4405F?logo=instagram&logoColor=white)](https://instagram.com/YOUR-HANDLE)
[![TikTok](https://img.shields.io/badge/TikTok-@YOUR--HANDLE-000000?logo=tiktok&logoColor=white)](https://tiktok.com/@YOUR-HANDLE)
[![Facebook](https://img.shields.io/badge/Facebook-Huzaifa-1877F2?logo=facebook&logoColor=white)](https://facebook.com/YOUR-PAGE)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-Chat-25D366?logo=whatsapp&logoColor=white)](https://wa.me/234XXXXXXXXXX)

---

## 🙏 Acknowledgements

Thank you to the three clients for trusting me with their final year project, and to the open tools that made it possible: Font Awesome, Paystack, Cloudinary, Google Sheets and Node.js.

---

<div align="center">

© 2026 G-Sneaker · Built with care by **Huxaipha** (indiehacker07)

</div>
