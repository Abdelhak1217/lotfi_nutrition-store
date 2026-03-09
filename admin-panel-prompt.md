# 📁 الملف الثاني – Admin Panel Prompt (Lotfi Nutrition Backend)

## 🛠️ Lotfi Nutrition – Complete Admin Panel & Backend System

### 📌 Project Overview:
Build a complete backend system + admin dashboard for "Lotfi Nutrition", an Algerian supplement store. The admin can manage everything:
* Products, stock, orders, customers, delivery, coupons, packages, agents
* Real-time dashboard with live metrics
* Algerian-specific features (wilaya delivery, local couriers)

### 🎯 Core Requirements:

#### 1. Authentication
* Secure login for admin (email + password)
* JWT-based authentication
* Only one admin (no multiple roles for now)

#### 2. Dashboard (Real-Time Metrics)
* Live stats:
  * Total orders (today, week, month)
  * Total revenue (today, week, month)
  * Completed vs pending orders
  * Top-selling products
  * Low stock alerts
  * Recent orders (live feed)
* Charts: revenue over time, orders by status, sales by category

#### 3. Product Management
* CRUD products
* Fields:
  * Name (multilingual? optional)
  * Description
  * Category (Protein, Creatine, Pre-workout, Vitamins, Packages)
  * Tags: Men, Women, Unisex, New, Bestseller, Sale, Popular
  * Flavors (array, e.g., `["Chocolate", "Vanilla"]`)
  * Sizes (array of objects: `{ size: "1kg", price: 12500, stock: 50 }`)
  * Images (upload multiple, PNG with transparency)
  * Stock status (auto-calculated from sizes)
* Bulk edit (price, stock)

#### 4. Package Management
* Create bundles (multiple products together)
* Select products + quantities
* Set package price (or auto-calculate discount)
* Package image, name, description
* Tags (same as products)

#### 5. Inventory Management (Smart)
* Track stock per size/flavor
* Low stock threshold alert (configurable)
* Archive out-of-stock products (hide from frontend)
* Stock history (when changed, by whom)

#### 6. Order Management
* View all orders (table with filters)
* Filters: by status, date, wilaya, customer
* Order details:
  * Customer info (name, phone, address)
  * Products (name, flavor, size, quantity, price)
  * Subtotal, delivery fee, total
  * Coupon applied
  * Delivery method
  * Status: Pending, Confirmed, Processing, Shipped, Delivered, Cancelled
* Update status (with timestamp)
* Mark as spam (filter out fake orders)
* Export orders (Excel/CSV) – one click
* Print shipping labels

#### 7. Delivery Management (Algeria-specific)
* Wilaya-based delivery pricing:
  * Set price for each wilaya (or group)
  * Example: North = 400 DA, South = 800 DA, etc.
* Integration with local couriers:
  * Yalidine, Mayel, Zexpresse, etc.
  * Export orders in their required format (CSV)
  * Auto-generate tracking numbers (optional)
* Delivery agents (if using in-house):
  * Assign orders to agents
  * Track agent performance

#### 8. Customer Management
* View all customers (name, phone, address, total orders)
* Customer order history
* Blacklist customers (spam)

#### 9. Coupon Management
* Create coupons:
  * Code (unique)
  * Type: percentage or fixed amount
  * Value
  * Min order amount (optional)
  * Expiry date
  * Usage limit (optional)
* View coupon usage

#### 10. Agent Management (Optional)
* Add delivery agents
* Track:
  * Orders assigned
  * Orders delivered
  * Average delivery time
  * Ratings (if any)

#### 11. Settings
* Store info (name, address, phone, email, Instagram)
* Delivery settings (default fees, courier integration)
* Tax settings (if applicable)
* Notification settings (email/SMS for new orders)

#### 12. Reports & Analytics
* Sales reports (daily, weekly, monthly, custom range)
* Best-selling products
* Revenue by wilaya
* Order status breakdown
* Export reports (PDF, Excel)

#### 13. Real-Time Features
* WebSocket or polling for live order notifications
* Dashboard updates without refresh

#### 14. API Endpoints (for Frontend)
* `GET /api/products` – list products (with filters)
* `GET /api/products/:id` – single product
* `GET /api/categories` – list categories
* `GET /api/packages` – list packages
* `POST /api/orders` – create new order
* `GET /api/wilayas` – list wilayas with delivery fees
* `POST /api/validate-coupon` – check coupon
* `GET /api/favorites` – (optional, if using backend)

#### 15. Tech Stack
* Backend: Node.js + Express (or Next.js API routes)
* Database: MongoDB (flexible for products) or PostgreSQL
* Auth: JWT + bcrypt
* File storage: Cloudinary / Firebase Storage (for images)
* Real-time: Socket.io or Server-Sent Events
* Admin Panel UI: React + Tailwind + shadcn/ui (separate from frontend)
* Export: ExcelJS, PDFKit

#### 16. Security
* Admin routes protected
* Input validation
* Rate limiting on API
* CORS configured for frontend URL

#### 17. Deployment
* Backend deployable on Render / Railway / VPS
* Admin panel deployable on Vercel / Netlify
* Environment variables for all secrets

### ✅ Final Deliverable:
* Complete backend API
* Complete admin dashboard (React)
* Database schema
* Integration with frontend
* Ready for Algerian market

Use all provided files and screenshots as reference. Build exactly as described.
🚀
