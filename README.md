# ModeLane — Contemporary Luxury E-Commerce Platform

> **Summer Internship Project**  
> **Tech Stack:** MERN (MongoDB, Express.js, React 18, Node.js) with Vite, Tailwind CSS, Lucide Icons & JWT Auth.  
> **Repository Directory:** `C:\Users\tirth\.gemini\antigravity\scratch\modelane`

---

## 1. Project Overview

**ModeLane** is an industry-standard, full-stack MERN e-commerce application created as a capstone summer internship presentation. ModeLane encapsulates an upscale fashion atelier brand, pairing an editorial aesthetic with rigorous software engineering patterns:

- **Frontend:** Built with **React 18** and **Vite** for sub-second hot module replacement, styled using custom **Tailwind CSS** design tokens, and powered by the **Context API** for state management.
- **Backend:** Scalable RESTful API engineered in **Node.js** with **Express.js**, following clean Controller-Service-Repository separation of concerns.
- **Database:** **MongoDB** with **Mongoose** object modeling. Includes smart dual-mode database connectivity: connects to local/cloud MongoDB if available, or automatically boots an in-memory database server (`mongodb-memory-server`) with seeded catalog data for immediate, zero-dependency evaluator demonstrations.
- **Security:** Stateless authentication using signed JSON Web Tokens (**JWT**), password hashing with **bcrypt**, and strict Role-Based Access Control (**RBAC**).

---

## 2. Core Functional Modules

### 👤 User & Authentication Module
- **JWT Authorization:** Stateless token persistence in localStorage with Axios request interceptors automatically injecting Bearer authorization headers.
- **Password Security:** Salted and hashed passwords using `bcryptjs`.
- **Role-Based Access Control (RBAC):** Distinct roles for `customer` and `admin`. Backend protected routes reject non-admin access with `403 Forbidden`, while frontend guards protect admin UI routes (`AdminRoute`).
- **Profile & Address Book:** Customers can update profile information, modify account passwords, and maintain a book of default shipping destinations.

### 🛍️ Product Catalog & Discovery Module
- **Faceted Filtering:** Real-time filtering by department (`Men`, `Women`, `Outerwear`, `Accessories`, `Footwear`), price range slider (\$20–\$350+), customer star ratings, and in-stock inventory toggles.
- **Search & Sort:** Full-text regex search across product names, descriptions, and brands. Sorting by Newest, Price (Low-to-High / High-to-Low), and Rating.
- **Rich Product Details:** Multi-angle image galleries with interactive thumbnail previews, dynamic size and color selectors, real-time inventory counter, and related products carousel.
- **Customer Testimonials:** Verified customer star ratings and feedback reviews.

### 🛒 Cart & Wishlist Module
- **Stateful Shopping Bag:** Synced with local storage and validated against inventory limits to prevent over-purchasing.
- **Promotional Discount Engine:** Integrated coupon validator supporting codes like:
  - `SUMMER20` — 20% off entire order
  - `MODE10` — 10% member discount
  - `WELCOME15` — 15% first-order discount
- **Complimentary Shipping Calculator:** Visual progress bar displaying how much more to add to qualify for free express shipping.
- **Wishlist:** One-click heart toggling with seamless "Move to Bag" workflow.

### 💳 Checkout & Payments Simulation Module
- **Step 1: Destination Selection:** Choose from stored addresses or input new delivery coordinates.
- **Step 2: Delivery Method:** Standard complimentary delivery vs. Priority White Glove Express.
- **Step 3: Multi-channel Payment Simulator:**
  - **Credit/Debit Card:** Interactive card input with "Autofill Test Card" button.
  - **UPI / Dynamic QR Code:** Generates dynamic scan-and-pay QR code simulator for mobile UPI apps.
  - **Cash on Delivery (COD):** Doorstep OTP verification instructions.
- **Step 4: Atomic Settlement:** Decrements catalog stock in real time, generates unique transaction IDs, and creates order records.

### 📦 Order Management & Tracking Module
- **Visual Journey Tracker:** 4-stage fulfillment milestones (`Placed` ➔ `Processing` ➔ `Shipped` ➔ `Delivered`).
- **Activity Log:** Audit trail with timestamps and status notes.
- **Printable Invoices:** Client invoice view with print stylesheet (`window.print()`).
- **Order Cancellation:** Customers can cancel orders that have not yet dispatched, automatically restocking inventory.

### 🛡️ Admin Management Operations Console
- **Analytics KPI Dashboard:** Real-time metrics for Gross Sales Revenue, Customer Order Count, Active Products in Catalog, and Registered Clients.
- **Product Inventory CRUD:**
  - Create new pieces with image URLs, sizes, colors, and stock levels.
  - Edit existing piece specifications and pricing.
  - Delete catalog items with verification prompts.
- **Order Fulfillment Console:** View all orders, filter by status, and update status dropdown in real time to progress customer order tracking.
- **Patron Directory:** Manage user accounts and toggle customer/admin privilege roles.

---

## 3. Demo Credentials

For swift evaluation during the internship presentation, one-click login buttons are embedded directly into the `/login` page:

| Role | Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@modelane.com` | `admin123` | Full Admin Console, Analytics, Product CRUD, Order Status Updater |
| **Customer** | `user@modelane.com` | `password123` | Storefront, Shopping Bag, Wishlist, Checkout, Order Ledger |

---

## 4. Project Directory Layout

```
modelane/
├── backend/
│   ├── src/
│   │   ├── config/             # Database connection & memory fallback
│   │   ├── controllers/        # Express request handling logic
│   │   ├── middleware/         # JWT Auth & error handlers
│   │   ├── models/             # Mongoose schemas (User, Product, Order)
│   │   ├── routes/             # REST API routes (/api/auth, /api/products, etc.)
│   │   ├── utils/              # Token helpers & seed datasets
│   │   ├── seeder.js           # CLI data seed utility
│   │   └── server.js           # Express app entry point
│   ├── .env                    # Environment configuration
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/          # Sidebar, layout, status badges
│   │   │   ├── cart/           # Cart rows, summary, promo engine
│   │   │   ├── common/         # Navbar, footer, loaders, rating stars
│   │   │   ├── home/           # Hero, categories, promo banners
│   │   │   └── product/        # Product cards, filter drawer, reviews
│   │   ├── context/            # AuthContext, CartContext, WishlistContext
│   │   ├── pages/
│   │   │   ├── admin/          # Dashboard, Products, Orders, Users
│   │   │   └── ...             # Shop, ProductDetail, Cart, Checkout, etc.
│   │   ├── services/           # Axios HTTP client with interceptor
│   │   ├── App.jsx             # React routing definition
│   │   └── index.css           # Tailwind custom styling
│   ├── vite.config.js          # Vite configuration with /api proxy
│   └── package.json
│
├── package.json                # Root automation scripts
└── README.md                   # Documentation & evaluation guide
```

---

## 5. Quick Start Guide

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation & Launching

1. **Navigate to the project root:**
   ```bash
   cd C:\Users\tirth\.gemini\antigravity\scratch\modelane
   ```

2. **Start Backend Server (Port 5000):**
   ```bash
   cd backend
   npm run dev
   ```
   *(The server connects to MongoDB or boots an in-memory database automatically with initial catalog data).*

3. **Start Frontend Client (Port 5173):**
   In a second terminal:
   ```bash
   cd frontend
   npm run dev
   ```

4. **Access the Application:**
   - Storefront: [http://localhost:5173](http://localhost:5173)
   - Admin Console: [http://localhost:5173/admin](http://localhost:5173/admin)
   - Backend Health Check: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 6. REST API Reference

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register new customer account |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT |
| `GET` | `/api/auth/profile` | Private | Retrieve logged-in profile & addresses |
| `PUT` | `/api/auth/profile` | Private | Update credentials / details |
| `POST` | `/api/auth/address` | Private | Add saved delivery address |
| `GET` | `/api/auth/wishlist` | Private | Retrieve user wishlist |
| `POST` | `/api/auth/wishlist/:id` | Private | Toggle item in wishlist |
| `GET` | `/api/products` | Public | Paginated, filtered, sorted catalog |
| `GET` | `/api/products/featured` | Public | Signature showcase pieces |
| `GET` | `/api/products/:id` | Public | Product details & related items |
| `POST` | `/api/products/:id/reviews` | Private | Submit star review & comment |
| `POST` | `/api/orders` | Private | Atomic checkout & inventory deduction |
| `GET` | `/api/orders/myorders` | Private | Retrieve patron's order history |
| `GET` | `/api/orders/:id` | Private | Retrieve order tracking & invoice |
| `PUT` | `/api/orders/:id/cancel` | Private | Cancel order & restock inventory |
| `POST` | `/api/coupons/validate` | Public | Validate promotional discount codes |
| `GET` | `/api/admin/stats` | Admin | Dashboard revenue & fulfillment KPIs |
| `GET` | `/api/admin/orders` | Admin | View all customer orders |
| `PUT` | `/api/admin/orders/:id/status` | Admin | Update order fulfillment milestone |
| `POST` | `/api/admin/products` | Admin | Publish new catalog piece |
| `PUT` | `/api/admin/products/:id` | Admin | Update piece specifications & stock |
| `DELETE` | `/api/admin/products/:id` | Admin | Remove piece from catalog |
| `GET` | `/api/admin/users` | Admin | View patron directory |
| `PUT` | `/api/admin/users/:id/role` | Admin | Toggle administrative access |
