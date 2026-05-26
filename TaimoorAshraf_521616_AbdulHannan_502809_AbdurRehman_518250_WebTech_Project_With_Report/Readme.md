# 🛒 Handphone — Full-Stack E-Commerce Platform

> **Authors:** Taimoor Ashraf (521616) · Abdul Hannan (502809) · Abdur Rehman (518250)  
> **Course:** Web Technologies  

A production-ready e-commerce web application featuring a **Next.js 15** storefront with an **Express 5 / MongoDB** REST API backend. Supports Stripe payments, Cloudinary image uploads, admin dashboards, analytics, and role-based access.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Repository Structure](#3-repository-structure)
4. [Features](#4-features)
5. [Prerequisites](#5-prerequisites)
6. [Environment Variables](#6-environment-variables)
7. [Installation & Setup](#7-installation--setup)
8. [Running the Project Locally](#8-running-the-project-locally)
9. [Available Scripts](#9-available-scripts)
10. [Frontend Documentation](#10-frontend-documentation)
11. [Backend Documentation](#11-backend-documentation)
12. [API Reference](#12-api-reference)
13. [Database Models](#13-database-models)
14. [Authentication & Security](#14-authentication--security)
15. [Payment Integration](#15-payment-integration)
16. [Deployment](#16-deployment)

---

## 1. Project Overview

**Handphone** is a feature-complete e-commerce platform for electronics/handphones that includes:

- **Customer Storefront** — browse, search, filter products; manage cart; checkout with Stripe or mobile payments; view order history
- **Admin Panel** — manage products, customers, orders, and view analytics dashboards
- **Secure Backend API** — JWT cookie auth, rate limiting, Helmet security headers, Cloudinary media, Stripe payment processing

---

## 2. Tech Stack

### Frontend (`client/`)

| Technology | Purpose |
|---|---|
| **Next.js 15** (App Router) | Framework, SSR, routing |
| **React 19** | UI library |
| **Tailwind CSS 4** | Styling |
| **Zustand** | Global state management |
| **Axios** | HTTP client |
| **@stripe/react-stripe-js** | Stripe payment UI |
| **Recharts** | Analytics charts |
| **Framer Motion** | Animations |
| **Lucide React / react-icons** | Icon sets |
| **React Hook Form** | Form handling |
| **React Hot Toast** | Notifications |
| **Swiper** | Product carousels |

### Backend (`server/`)

| Technology | Purpose |
|---|---|
| **Node.js + Express 5** | Server framework |
| **MongoDB + Mongoose** | Database & ODM |
| **JSON Web Token (JWT)** | Authentication tokens |
| **bcrypt** | Password hashing |
| **Stripe SDK** | Payment processing |
| **Cloudinary** | Image hosting & uploads |
| **Multer** | File upload handling |
| **Helmet** | HTTP security headers |
| **express-rate-limit** | API rate limiting |
| **CORS** | Cross-origin requests |
| **cookie-parser** | Cookie handling |
| **Nodemailer** | Email sending |
| **Morgan** | HTTP request logging |

---

## 3. Repository Structure

```
Handphone/
├── client/                         # Next.js frontend
│   ├── public/                     # Static assets (images, icons)
│   ├── src/
│   │   ├── app/                    # Next.js App Router pages
│   │   │   ├── admin/              # Admin panel pages
│   │   │   │   ├── page.js         # Admin dashboard
│   │   │   │   ├── analytics/      # Analytics charts
│   │   │   │   ├── customer-management/  # Customer CRUD
│   │   │   │   ├── order/          # Order management
│   │   │   │   └── product/        # Product CRUD
│   │   │   ├── customers/          # Customer-facing pages
│   │   │   │   ├── orders/         # Order history & detail
│   │   │   │   ├── products/       # Product listing, detail, cart, checkout
│   │   │   │   ├── profile/        # User profile
│   │   │   │   └── support/        # Support page
│   │   │   ├── login/              # Login page
│   │   │   ├── signup/             # Sign-up page
│   │   │   ├── layout.js           # Root layout
│   │   │   ├── page.js             # Landing / home page
│   │   │   └── globals.css         # Global styles
│   │   ├── components/             # Reusable UI components
│   │   │   ├── Navbar.js           # Top navigation bar
│   │   │   ├── Header.js           # Page header
│   │   │   ├── Topnavbar.js        # Secondary top nav
│   │   │   ├── Bottomnavbar.js     # Mobile bottom nav
│   │   │   ├── Adminsidebar.js     # Admin sidebar navigation
│   │   │   ├── ProductCard.js      # Product display card
│   │   │   ├── ShoppingCart.js     # Cart drawer/panel
│   │   │   ├── CheckoutModel.js    # Checkout modal
│   │   │   ├── FilterSidebar.js    # Product filter panel
│   │   │   ├── Productsfilter.js   # Filter controls
│   │   │   └── Protectedroute.js   # Route auth guard
│   │   └── Store/                  # Zustand state stores
│   │       ├── UserAuthStore.jsx   # Authentication state
│   │       ├── CartStore.js        # Cart state
│   │       ├── ProductStore.js     # Product listing state
│   │       ├── AdressStore.js      # Shipping address state
│   │       ├── Messagestore.jsx    # UI message/toast state
│   │       └── AxiosInstance.jsx   # Configured Axios client
│   ├── .env.example                # Frontend env template
│   ├── next.config.mjs             # Next.js configuration
│   ├── tailwind.config.js          # Tailwind configuration
│   └── package.json
│
├── server/                         # Express backend
│   ├── controllers/
│   │   ├── user.js                 # Auth + customer logic
│   │   └── product.js              # Product CRUD logic
│   ├── middlewares/
│   │   └── checkauth.js            # JWT auth middleware
│   ├── models/
│   │   ├── user.js                 # User schema
│   │   ├── product.js              # Product schema
│   │   ├── cart.js                 # Cart schema
│   │   ├── order.js                # Order schema
│   │   └── Analytics.js            # Analytics event schema
│   ├── routes/
│   │   ├── user.js                 # /user routes
│   │   ├── product.js              # /product routes
│   │   ├── order.js                # /api order routes
│   │   ├── cart.js                 # /api/cart routes
│   │   ├── analytics.js            # /api/analytics routes
│   │   └── admin.js                # /api/admin routes
│   ├── services/
│   │   ├── authentication.js       # JWT sign/verify helpers
│   │   └── cloudinary.js           # Cloudinary config
│   ├── seedProducts.js             # Database seeder script
│   ├── index.js                    # App entry point
│   ├── .env.example                # Backend env template
│   └── package.json
│
├── .gitignore                      # Root git ignore rules
├── Readme.md                       # This file
└── report.pdf                      # Project report
```

---

## 4. Features

### Customer Features
- **Authentication** — sign up, login, logout, session persistence via HTTP-only cookies
- **Product Browsing** — view all products with pagination, search by keyword, filter by category/price/tags
- **Product Detail** — full product page with images, description, SKU lookup
- **Shopping Cart** — add/update/remove items, live item count badge, cart drawer
- **Checkout** — Stripe Checkout session flow, payment intent confirmation, mobile payment simulation (EasyPaisa/JazzCash)
- **Order Management** — view full order history, order detail with status tracking, cancel pending orders
- **User Profile** — update name, email, phone, profile picture, shipping address

### Admin Features
- **Dashboard** — revenue summary, order counts, recent orders, top products
- **Product Management** — add/edit/delete products with image upload to Cloudinary, stock management
- **Customer Management** — list all customers, search, view stats, update or delete accounts, send emails
- **Order Management** — view all orders with filters (status, date range, search), update order status, edit customer billing info
- **Analytics** — revenue trends chart, top-selling products, category breakdown, customer analytics

### Platform Features
- JWT in HTTP-only cookies — stateless, secure auth
- API rate limiting (100 req/15 min per IP on `/api/*`)
- Helmet security headers on all responses
- CORS with credentials support
- Cloudinary integration for product + profile images
- Stripe webhook endpoint for async payment events
- Stock validation on every order creation
- MongoDB aggregation pipelines for analytics

---

## 5. Prerequisites

Make sure you have the following installed:

- **Node.js** 18 or higher (v20 LTS recommended)
- **npm** 9+
- **MongoDB** — Atlas cloud instance or local MongoDB
- **Stripe account** — for payment processing ([stripe.com](https://stripe.com))
- **Cloudinary account** — for image hosting ([cloudinary.com](https://cloudinary.com))

---

## 6. Environment Variables

### Backend — `server/.env`

Copy `server/.env.example` to `server/.env` and fill in your values:

```env
# MongoDB
Mongo_Url=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>

# Server
PORT=5001
NODE_ENV=development

# Frontend origin (used for CORS and Stripe redirect URLs)
FRONTEND_URL=http://localhost:3000
STRIPE_REDIRECT_BASE_URL=http://localhost:3000

# Stripe (get from https://dashboard.stripe.com/apikeys)
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxxxxx

# Cloudinary (get from https://console.cloudinary.com)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend — `client/.env.local`

Copy `client/.env.example` to `client/.env.local` and fill in your values:

```env
# Stripe (publishable key — safe to expose in browser)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxx

# Backend API base URL
NEXT_PUBLIC_API_URL=http://localhost:5001/api/products
NEXT_PUBLIC_API_BASE_URL=http://localhost:5001
```

> **Security note:** Never commit real `.env` files. The `*.env` pattern is already in `.gitignore`.

---

## 7. Installation & Setup

Clone the repository and install dependencies for both apps:

```bash
# 1. Navigate to the project root
cd path/to/project

# 2. Install backend dependencies
cd server
npm install

# 3. Install frontend dependencies
cd ../client
npm install
```

To seed the database with sample products (optional):

```bash
cd server
node seedProducts.js
```

---

## 8. Running the Project Locally

Start the backend and frontend in **two separate terminals**.

### Terminal 1 — Backend API

```bash
cd server
npm start
# or for development with auto-reload:
npm run dev
```

Server starts at: **`http://localhost:5001`**

### Terminal 2 — Frontend App

```bash
cd client
npm run dev
```

App opens at: **`http://localhost:3000`**

---

## 9. Available Scripts

### Client (`client/`)

| Script | Description |
|---|---|
| `npm run dev` | Start Next.js development server with hot-reload |
| `npm run build` | Build production-optimised assets |
| `npm run start` | Serve the production build |

### Server (`server/`)

| Script | Description |
|---|---|
| `npm start` | Start Express server with `node` |
| `npm run dev` | Start with `nodemon` for auto-reload on file changes |
| `npm test` | Placeholder (test runner not yet configured) |

---

## 10. Frontend Documentation

### State Management (Zustand Stores)

| Store | File | Responsibility |
|---|---|---|
| `UserAuthStore` | `Store/UserAuthStore.jsx` | Current user, login/logout actions, auth check |
| `CartStore` | `Store/CartStore.js` | Cart items, totals, add/remove/update actions |
| `ProductStore` | `Store/ProductStore.js` | Product list, filters, search state |
| `AdressStore` | `Store/AdressStore.js` | Shipping address form state |
| `Messagestore` | `Store/Messagestore.jsx` | Toast/notification messages |

### Axios Instance

`Store/AxiosInstance.jsx` exports a pre-configured Axios client with:
- `baseURL` pointing to the backend
- `withCredentials: true` so cookies are sent with every request

### Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | `app/page.js` | Home / landing page |
| `/login` | `app/login/page.js` | Login form |
| `/signup` | `app/signup/page.js` | Registration form |
| `/customers/products` | `app/customers/products/page.js` | Product listing with filters |
| `/customers/products/details/[id]` | `app/customers/products/details/[id]/page.js` | Product detail page |
| `/customers/products/cart` | `app/customers/products/cart/page.js` | Shopping cart |
| `/customers/products/checkout/success` | `...checkout/success/page.js` | Payment success confirmation |
| `/customers/products/checkout/error` | `...checkout/error/page.js` | Payment failure/cancel page |
| `/customers/orders` | `app/customers/orders/page.js` | Order history list |
| `/customers/orders/[orderId]` | `app/customers/orders/[orderId]/page.js` | Order detail view |
| `/customers/profile` | `app/customers/profile/page.js` | User profile & settings |
| `/customers/support` | `app/customers/support/page.js` | Support / contact |
| `/admin` | `app/admin/page.js` | Admin dashboard |
| `/admin/product` | `app/admin/product/page.js` | Product management |
| `/admin/customer-management` | `app/admin/customer-management/page.js` | Customer management |
| `/admin/order` | `app/admin/order/page.js` | Order management |
| `/admin/analytics` | `app/admin/analytics/page.js` | Analytics & charts |

### Key Components

| Component | Description |
|---|---|
| `Navbar.js` | Main navigation with user menu and cart icon |
| `Topnavbar.js` | Secondary top navigation bar |
| `Bottomnavbar.js` | Mobile-friendly bottom navigation |
| `Adminsidebar.js` | Admin panel sidebar with nav links |
| `ProductCard.js` | Product card with image, price, add-to-cart |
| `ShoppingCart.js` | Slide-out cart drawer showing all items |
| `CheckoutModel.js` | Checkout modal / payment selection |
| `FilterSidebar.js` | Sidebar filter for category, price, tags |
| `Productsfilter.js` | Filter control bar at top of product listing |
| `Protectedroute.js` | HOC that redirects unauthenticated users |

---

## 11. Backend Documentation

### Entry Point — `server/index.js`

The main server file configures:
- MongoDB connection via Mongoose
- CORS with credentials
- Helmet security headers
- Rate limiter (100 req / 15 min on `/api/*`)
- Stripe webhook raw body parser at `/api/webhook`
- `express.json` body parser (10MB limit)
- `express-fileupload` and `cookie-parser`
- All route mounts

### Middleware — `middlewares/checkauth.js`

Verifies the JWT cookie on protected routes. Attaches the decoded user to `req.user`. Returns `401` if token is missing or invalid.

### Services

| Service | File | Description |
|---|---|---|
| Authentication | `services/authentication.js` | JWT sign and verify helpers |
| Cloudinary | `services/cloudinary.js` | Cloudinary SDK configuration |

### Controllers

#### `controllers/user.js`

| Function | Description |
|---|---|
| `registerUser` | Creates a new customer account |
| `loginUser` | Validates credentials, sets JWT cookie |
| `logout` | Clears the JWT cookie |
| `check` | Returns the currently authenticated user |
| `updateuser` | Updates profile fields and/or profile image |
| `getusersforsidebar` | Lists users for messaging/sidebar |
| `admin` | Registers an admin account |
| `getAllCustomers` | Paginated list of all customers |
| `getCustomerById` | Single customer detail |
| `updateCustomer` | Update customer fields |
| `deleteCustomer` | Delete a customer account |
| `getCustomerStats` | Aggregate customer statistics |
| `searchCustomers` | Search customers by name/email |
| `sendEmailToCustomer` | Send an email to a specific customer |

#### `controllers/product.js`

| Function | Description |
|---|---|
| `addproduct` | Create a new product with Cloudinary image upload |
| `getallproducts` | Paginated, filterable product list |
| `getProductById` | Single product by MongoDB ID |
| `getProductBySku` | Single product by SKU code |
| `getProductsByCategory` | Products filtered by category |
| `searchProducts` | Full-text keyword product search |
| `getFeaturedProducts` | Products flagged as featured |
| `getTrendingProducts` | Products flagged as trending |
| `getNewProducts` | Recently added products |
| `getHotProducts` | Hot / best-seller products |
| `getProductStats` | Aggregate product statistics |
| `updateProduct` | Update product fields and/or images |
| `deleteProduct` | Delete a product |

---

## 12. API Reference

Base URL (local): `http://localhost:5001`

> All routes marked **(auth)** require a valid JWT cookie. Send all requests with `withCredentials: true` / `credentials: 'include'`.

### User Routes — `/user`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/user/sign-up` | — | Register a new customer |
| POST | `/user/login` | — | Login and receive JWT cookie |
| GET | `/user/logout` | — | Clear the JWT cookie |
| GET | `/user/check` | ✅ | Get currently authenticated user |
| POST | `/user/update` | ✅ | Update profile details |
| GET | `/user/getusers` | ✅ | List users |
| POST | `/user/admin-register` | — | Register an admin account |
| GET | `/user/customers` | ✅ | List all customers (paginated) |
| GET | `/user/customers/stats` | ✅ | Customer aggregate statistics |
| GET | `/user/customers/search?q=` | ✅ | Search customers |
| GET | `/user/customers/:customerId` | ✅ | Get single customer |
| PUT | `/user/customers/:customerId` | ✅ | Update customer |
| DELETE | `/user/customers/:customerId` | ✅ | Delete customer |
| POST | `/user/customers/:customerId/email` | ✅ | Email a customer |

### Product Routes — `/product`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/product/addproduct` | ✅ | Create a new product |
| GET | `/product/getallproducts` | — | All products (paginated) |
| GET | `/product/stats` | — | Product statistics |
| GET | `/product/featured` | — | Featured products |
| GET | `/product/trending` | — | Trending products |
| GET | `/product/new` | — | Newest products |
| GET | `/product/hot` | — | Hot products |
| GET | `/product/search?q=` | — | Search products |
| GET | `/product/category/:category` | — | Products by category |
| GET | `/product/sku/:sku` | — | Product by SKU |
| GET | `/product/:productId` | — | Product by ID |
| PUT | `/product/:productId` | ✅ | Update a product |
| DELETE | `/product/:productId` | ✅ | Delete a product |

### Order Routes — `/api`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/create-stripe-checkout` | ✅ | Create a Stripe Checkout session |
| POST | `/api/stripe-success` | ✅ | Confirm Stripe Checkout and create order |
| POST | `/api/confirm-payment` | ✅ | Confirm payment intent and create order |
| POST | `/api/create-with-mobile-payment` | ✅ | Create order via mobile payment |
| GET | `/api/my-orders` | ✅ | Get the current user's orders |
| GET | `/api/:orderId` | ✅ | Get a single order |
| PATCH | `/api/:orderId/cancel` | ✅ | Cancel an order |
| POST | `/api/webhook/stripe` | — | Stripe webhook (raw body) |
| GET | `/api/admin/orders` | ✅ | Admin: all orders (filtered) |
| GET | `/api/admin/orders/:orderId` | ✅ | Admin: single order detail |
| PATCH | `/api/admin/orders/:orderId/status` | ✅ | Admin: update order status |
| PATCH | `/api/admin/orders/:orderId/customer` | ✅ | Admin: update billing info |
| GET | `/api/admin/orders/stats/dashboard` | ✅ | Admin: order dashboard stats |

### Cart Routes — `/api/cart`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/cart/get-cart` | ✅ | Get current user's cart |
| POST | `/api/cart/add` | ✅ | Add item to cart |
| PUT | `/api/cart/update/:itemId` | ✅ | Update cart item quantity |
| DELETE | `/api/cart/remove/:itemId` | ✅ | Remove item from cart |
| DELETE | `/api/cart/clear` | ✅ | Clear the entire cart |
| GET | `/api/cart/count` | ✅ | Get item count in cart |

### Analytics Routes — `/api/analytics`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/analytics/dashboard` | ✅ | Overall analytics dashboard |
| GET | `/api/analytics/revenue-trends` | ✅ | Revenue over time |
| GET | `/api/analytics/top-products` | ✅ | Top-selling products |
| GET | `/api/analytics/categories` | ✅ | Sales by category |
| GET | `/api/analytics/customers` | ✅ | Customer analytics |
| POST | `/api/analytics/track` | — | Track a custom event |

### Admin Dashboard Routes — `/api/admin`

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/admin/dashboard/stats` | — | Summary stats for admin dashboard |
| GET | `/api/admin/dashboard/revenue-chart` | — | Revenue chart data |
| GET | `/api/admin/dashboard/recent-orders` | — | Recent orders list |
| GET | `/api/admin/dashboard/top-products` | — | Top products list |

---

## 13. Database Models

### User

| Field | Type | Description |
|---|---|---|
| `name` | String | Full name |
| `email` | String (unique) | Email address |
| `password` | String | Bcrypt-hashed password (never returned in queries) |
| `phone` | String | Phone number |
| `profileImg` | String | Cloudinary image URL |
| `role` | `admin` \| `customer` | User role |
| `status` | `active` \| `inactive` \| `new` | Account status |
| `segment` | `vip` \| `loyal` \| `regular` \| `new` | Customer segment |
| `totalOrders` | Number | Lifetime order count |
| `totalSpent` | Number | Lifetime spend |
| `averageOrderValue` | Number | Calculated average order value |
| `address` | Object | `{ location, city, state, zipCode, country }` |

### Product

Fields include: `name`, `description`, `price`, `stock`, `sales`, `sku`, `category`, `brand`, `images` (array with Cloudinary URLs), `isFeatured`, `isTrending`, `isNew`, `isHot`, `tags`.

### Cart

One document per user. Contains an `items` array with `{ product (ref), quantity, price }`, plus computed `subtotal` and `totalItems`.

### Order

| Field | Type | Description |
|---|---|---|
| `user` | ObjectId ref | The customer |
| `items` | Array | `[{ product, quantity, price, selectedOptions }]` |
| `billingInfo` | Object | `{ name, email, phone, address, city, state, zipCode, country }` |
| `paymentMethod` | String | `card`, `easypaisa`, `jazzcash`, etc. |
| `paymentData` | Object | `{ transactionId, sessionId, status, amount, paymentMethod, timestamp }` |
| `subtotal` | Number | Items total |
| `shippingCost` | Number | Shipping fee |
| `tax` | Number | Tax amount |
| `discount` | Number | Discount applied |
| `totalAmount` | Number | Final amount |
| `status` | String | `confirmed` → `processing` → `shipped` → `delivered` \| `cancelled` |
| `statusHistory` | Array | Audit trail of status changes |
| `orderNumber` | String | Auto-generated human-readable number |

### Analytics

Tracks events: `page_view`, `product_view`, `add_to_cart`, `checkout_start`, `purchase`. Stores `userId`, `eventType`, `data`, and `timestamp`.

---

## 14. Authentication & Security

- **JWT in HTTP-only cookie** named `token` — not accessible from JavaScript, protected from XSS
- **`checkauth` middleware** verifies the token on every protected route
- **`withCredentials: true`** set on all Axios requests to send the cookie cross-origin
- **Helmet** sets secure HTTP headers (CSP, HSTS, X-Frame-Options, etc.)
- **express-rate-limit** — 100 requests per 15-minute window per IP on all `/api/*` routes
- **CORS** configured to only allow the frontend origin with credentials

---

## 15. Payment Integration

### Stripe Checkout Flow

1. Frontend sends cart data to `POST /api/create-stripe-checkout`
2. Backend validates stock & prices, creates a Stripe Checkout Session
3. Frontend redirects user to Stripe-hosted payment page
4. On success, Stripe redirects to `/customers/products/checkout/success?session_id=...`
5. Frontend calls `POST /api/stripe-success` with the session ID
6. Backend verifies payment, creates the Order in MongoDB, deducts stock

### Payment Intent Flow (Direct Integration)

1. Frontend creates payment intent on backend
2. User enters card details in Stripe Elements
3. Frontend confirms the payment intent
4. On success, calls `POST /api/confirm-payment` with `paymentIntentId`
5. Backend verifies, creates the Order

### Mobile Payment (Simulation)

- `POST /api/create-with-mobile-payment` accepts `provider` (easypaisa / jazzcash), `phoneNumber`, `accountNumber`
- Validates Pakistani phone number format (`+92/92/0 + 10 digits`)
- Simulates async payment processing (1.5s delay)
- Test tip: phone numbers ending in `0000` simulate a declined payment

### Stripe Webhook

- `POST /api/webhook/stripe` — receives Stripe events with signature verification
- Handles `payment_intent.succeeded` and `payment_intent.payment_failed`
- Set `STRIPE_WEBHOOK_SECRET` in your env (from Stripe dashboard or `stripe listen` CLI)

---

## 16. Deployment

### General Checklist (Both Apps)

- [ ] Set all environment variables on hosting platform (never commit `.env`)
- [ ] Set `NODE_ENV=production` on the backend
- [ ] Update `FRONTEND_URL` on backend to your live frontend domain
- [ ] Update `NEXT_PUBLIC_API_BASE_URL` on frontend to your live backend domain
- [ ] Update Stripe success/cancel URLs in backend env (`STRIPE_REDIRECT_BASE_URL`)
- [ ] Configure HTTPS — required for secure cookies in production
- [ ] Register Stripe webhook endpoint pointing to your live backend URL

### Backend — CapRover Deployment

The `server/captain-definition` file enables direct CapRover deployment.

1. Create a CapRover app (e.g. `handphone-server`) with Container HTTP Port `5001`
2. Set all `server/.env` variables inside the CapRover app settings
3. Add GitHub repository secrets:
   - `CAPROVER_SERVER` — e.g. `https://captain.your-domain.com`
   - `CAPROVER_APP` — your CapRover app name
   - `CAPROVER_APP_TOKEN` — from CapRover app deployment tab
4. Push to `main` — the GitHub Actions workflow auto-deploys when `server/**` files change
5. Manual deployment is also available via `workflow_dispatch`

### Frontend — Vercel (Recommended)

1. Connect your GitHub repository to [vercel.com](https://vercel.com)
2. Set Root Directory to `client`
3. Add all `NEXT_PUBLIC_*` environment variables in Vercel project settings
4. Deploy — Vercel auto-detects Next.js and handles the build

---

*Built with ❤️ for Web Technologies course — SEECS, NUST*
