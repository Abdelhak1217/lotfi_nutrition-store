# 📁 الملف الأول – Frontend Prompt (Lotfi Nutrition Store)

## 🏪 Lotfi Nutrition – Complete Frontend E-Commerce Website

### 📌 Project Overview:
Build a complete frontend for "Lotfi Nutrition", an Algerian supplement store (protein, creatine, pre-workout, vitamins, etc.). The website is mobile-first, supports 3 languages, and connects to a backend API.

### 🎯 Core Requirements:

#### 1. Pages (6 Core Pages)
* Home Page
* Shop / Catalog Page
* Product Details Page
* Checkout Page
* Order Success Page
* About Us Page
* Favorites Page

#### 2. Global Features (Every Page)
* Hamburger menu (☰) in top right with:
  * Language switcher (العربية, Français, English)
  * Dark Mode toggle
  * Contact, About, Favorites links
* Floating WhatsApp button (bottom right)
* Bottom navigation (mobile): Home, Shop, Favorites, About
* RTL support for Arabic (full layout mirror)
* Dark/Light mode with localStorage persistence

#### 3. Home Page
* Hero section with 3D product image (no people)
* Headline: "Lotfi Nutrition Store for Supplements"
* CTA: "Shop Now"
* Shop by Category (with rounded corner images at 15° angle)
* Featured products (product cards)
* Newsletter signup

#### 4. Shop / Catalog Page
* Hashtag-style filtering system (chips):
  * Gender: Men, Women, Unisex (mutually exclusive)
  * Status: New, Bestseller/Hot, Sale, Popular
  * Category: Protein, Creatine, Pre-workout, Vitamins, Packages
* Price range slider (min–max)
* Multi-select (except gender exclusive)
* Active filters as chips with X (remove individually)
* Clear all button
* Products update instantly with smooth animation
* Product cards:
  * Image with rounded corners (frameless, transparent PNG)
  * HOT badge (top-left of image)
  * Heart icon (top-right of image) – add to favorites
  * Stock status: "IN STOCK" (green) or "LOW STOCK" (orange) with light background
  * Product name, flavor, weight
  * Old price (strikethrough) + new price
  * No ratings, no reviews

#### 5. Product Details Page
* Large product image (rounded corners, frameless)
* Product name, tags (#Men, #New, etc.)
* Flavor selection (buttons)
* Size selection (buttons – each size has own price)
* Quantity selector (min 1)
* "Add to Cart" button (with animation)
* Description + Nutritional facts
* "Frequently Bought Together" section

#### 6. Checkout Page
* Form:
  * First Name, Last Name
  * Wilaya (dropdown) – delivery fee changes based on selection
  * Daira (input/dropdown)
  * Phone Number
  * Delivery Method: Home / Office
  * Coupon Code (optional)
  * Additional Notes (optional)
* Cart items:
  * Each product: image, name, flavor, size, quantity (+/-), remove (🗑️)
  * Edit flavor/size in cart
  * Quantity min = 1 (cannot go below, remove only via trash)
* Order summary:
  * Subtotal, Delivery fee, Total (updates in real time)
* "Confirm Order" button → sends to backend, then Order Success page

#### 7. Order Success Page
* Order confirmed message + order number
* Customer info card (name, phone, address, delivery method)
* Order details card:
  * Product image, name, flavor, size, quantity, price
  * Subtotal, delivery, total
* Share button – opens native share menu with all order details (to send to Instagram @lotfi.nutrition)
* "Continue Shopping" button

#### 8. Favorites Page
* List of saved products
* Each product in horizontal card layout (image left, details right)
* Remove from favorites (heart icon)
* Add to cart from favorites

#### 9. About Us Page
* Store story, mission
* Visit Us section:
  * Address: Médéa, Médéa
  * Phone, Email
  * Real image of store (not generic map)
  * List of branches (Algiers, Médéa, etc.) with Arabic names
  * "Open in Maps" button

#### 10. Packages (Bundles)
* Special product type: multiple items together
* Package card shows:
  * "PACKAGE" badge
  * Package name, included items count
  * Tags (#Men, #Sale, etc.)
  * Old price (strikethrough) + package price
  * No "SAVE" text (removed)
* Package details page shows all included products

#### 11. Animations & Interactions
* Micro-interactions: buttons scale on tap, cards lift on hover
* Page transitions: smooth fade/slide
* Filter animations: chips pop in/out, products stagger fade
* Add to cart: button animation + mini notification
* Dark mode toggle: smooth transition

#### 12. Languages & Localization
* 3 languages: Arabic, French, English
* RTL for Arabic (everything flips)
* Translate only static UI – do NOT translate product names, flavors, sizes, brands, or technical labels

#### 13. Backend Integration (API)
* Fetch products from backend
* Submit orders to backend
* Apply coupons
* Dynamic delivery fees based on wilaya
* Favorites saved in localStorage (no login)

#### 14. Tech Stack
* React + Vite
* Tailwind CSS
* Framer Motion (animations)
* i18next (translations + RTL)
* shadcn/ui (component library)
* localStorage (theme, favorites)
* Axios (API calls)

#### 15. What NOT to Include
* No user accounts / login / profile
* No online payment (cash on delivery only)
* No complex backend logic in frontend

#### 16. Assets
* Use 3D rendered product images (PNG with transparency)
* All product images have rounded corners
* Category images at 15° angle

### ✅ Final Deliverable:
* Complete React + Vite project
* All pages and features as described
* Responsive (mobile-first)
* Dark/Light mode working
* RTL working
* Ready to connect to backend API

Use the attached files and screenshots as reference. Build exactly what is described.
🚀
