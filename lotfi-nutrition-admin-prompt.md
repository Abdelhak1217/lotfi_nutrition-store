# 🚀 Prompt: Lotfi Nutrition - Admin Panel & Backend API

## 📌 Project Overview
Build a comprehensive, secure backend system and an administrative dashboard for **Lotfi Nutrition**, an Algerian sports supplement e-commerce store. The system must handle products, inventory, orders, delivery logistics (Algerian Wilayas), coupons, and real-time metrics.

## 🛠️ Tech Stack
* **Backend Framework:** Node.js with Express (or Next.js API routes)
* **Database:** MongoDB (for flexible product schemas) or PostgreSQL
* **Authentication:** JWT (JSON Web Tokens) + bcrypt
* **File Storage:** Cloudinary or Firebase Storage (for product images)
* **Real-time Updates:** Socket.io or Server-Sent Events (SSE)
* **Admin UI:** React 18+, Tailwind CSS, shadcn/ui components
* **Exporting:** ExcelJS (for CSV/Excel), PDFKit (for labels)

---

## 🔐 1. Authentication & Security
* **Admin Login:** Secure email/password login.
* **Role Management:** Single admin role (no multi-tenant or complex RBAC required initially).
* **Protection:** All API routes (except public frontend endpoints) must be protected by JWT middleware.
* **Security Measures:** Rate limiting, CORS configuration (restricted to the frontend URL), and input validation (e.g., Zod or Joi).

---

## 📊 2. Real-Time Dashboard
* **Live Metrics:**
  * Total Orders (Today, Week, Month).
  * Total Revenue (Today, Week, Month).
  * Order Status Breakdown (Pending vs. Completed).
* **Alerts:** Low stock warnings (configurable threshold).
* **Live Feed:** Recent incoming orders via WebSockets/SSE.
* **Charts:** Revenue over time (Line chart), Sales by category (Pie chart).

---

## 📦 3. Product & Inventory Management
* **CRUD Operations:** Create, Read, Update, Delete products.
* **Product Schema:**
  * Name, Description, Category (Protein, Creatine, Pre-workout, Vitamins, Packages).
  * Tags: Men, Women, Unisex, New, Bestseller, Sale, Popular.
  * Flavors: Array of strings (e.g., `["Chocolate", "Vanilla"]`).
  * Sizes & Pricing: Array of objects (e.g., `{ size: "1kg", price: 12500, stock: 50 }`).
  * Images: Multiple image uploads (PNG with transparency).
* **Smart Inventory:**
  * Stock is tracked per size/flavor combination.
  * Auto-calculate total stock status (In Stock, Low Stock, Out of Stock).
  * Archive out-of-stock products automatically (hide from frontend API).
* **Bulk Actions:** Edit prices or stock levels for multiple items simultaneously.

---

## 🎁 4. Package (Bundle) Management
* **Create Packages:** Group existing products together.
* **Configuration:** Select products + quantities for the bundle.
* **Pricing:** Set a custom package price (or auto-calculate a % discount).
* **Details:** Package image, name, description, and tags.

---

## 🛒 5. Order Management
* **Order Table:** View all orders with filters (Status, Date, Wilaya, Customer Name).
* **Order Details View:**
  * Customer Info: Name, Phone, Address, Wilaya.
  * Products: Name, Flavor, Size, Quantity, Unit Price.
  * Financials: Subtotal, Delivery Fee (based on Wilaya), Coupon Discount, Total.
  * Delivery Method: Home or Office.
* **Status Workflow:** Pending -> Confirmed -> Processing -> Shipped -> Delivered -> Cancelled.
* **Actions:**
  * Update status (with timestamp logging).
  * Mark as Spam (filters out fake orders).
  * Print Shipping Labels (PDF generation).
  * Export Orders (Excel/CSV) for couriers.

---

## 🚚 6. Delivery Logistics (Algeria-Specific)
* **Wilaya Pricing:**
  * Manage delivery fees for all 58 Algerian Wilayas.
  * Grouping capability (e.g., North = 400 DA, South = 800 DA).
* **Courier Integration:**
  * Export orders in specific CSV formats required by local couriers (Yalidine, Mayel, Zexpresse).
  * Auto-generate or input tracking numbers.
* **Agent Management (Optional):**
  * Assign orders to specific in-house delivery agents.
  * Track agent performance (orders assigned, delivered, average time).

---

## 👥 7. Customer & Coupon Management
* **Customers:**
  * View customer profiles (Name, Phone, Address).
  * Order history and total lifetime value.
  * Blacklist feature for spam/fake numbers.
* **Coupons:**
  * Create unique codes.
  * Type: Percentage (%) or Fixed Amount (DA).
  * Constraints: Minimum order amount, Expiry date, Usage limits.
  * Tracking: View how many times a coupon was used.

---

## ⚙️ 8. Settings & Reports
* **Store Settings:** Name, Address, Phone, Email, Instagram link.
* **Delivery Settings:** Default fees, active courier integrations.
* **Notifications:** Configure email/SMS alerts for new orders.
* **Analytics:** Generate sales reports (Daily, Weekly, Monthly, Custom Range), revenue by Wilaya, and best-selling products. Export to PDF/Excel.

---

## 🌐 9. Required API Endpoints (For Frontend)
* `GET /api/products` (Supports query params: category, tags, minPrice, maxPrice)
* `GET /api/products/:id`
* `GET /api/categories`
* `GET /api/packages`
* `POST /api/orders` (Create new order)
* `GET /api/wilayas` (List 58 wilayas with delivery fees)
* `POST /api/coupons/validate` (Check coupon validity and return discount)

## 🚫 Constraints
* Admin panel UI must be completely separate from the frontend store.
* Ensure robust error handling and validation for all incoming frontend requests.
