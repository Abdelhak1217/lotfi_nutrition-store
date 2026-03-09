# 🚀 Prompt: Lotfi Nutrition - Frontend E-Commerce Application

## 📌 Project Overview
Build a high-performance, mobile-first frontend for **Lotfi Nutrition**, an Algerian sports supplement e-commerce store. The application must support 3 languages (English, French, Arabic) with full RTL support, a dark/light mode toggle, and seamless animations. 

## 🛠️ Tech Stack
* **Framework:** React 18+ with Vite
* **Styling:** Tailwind CSS
* **Animations:** Framer Motion
* **Icons:** Lucide React
* **State Management:** React Context (Cart, Favorites, Theme, Language)
* **i18n:** `i18next` and `react-i18next`
* **Routing:** React Router DOM

---

## 🌍 Global Features & Layout
1. **Responsive Navigation:**
   * **Desktop:** Clean top navbar with Logo, Links, Search bar, Cart icon (with badge), and Hamburger menu.
   * **Mobile:** Bottom navigation bar featuring Home, Shop, Cart (floating/centered), Favorites, and About.
2. **Slide-out Sidebar Menu:**
   * Language Switcher (العربية, Français, English).
   * Theme Toggle (Dark/Light mode with `localStorage` persistence).
   * Navigation links.
3. **RTL Support:** The entire layout must mirror perfectly when Arabic is selected.
4. **Floating Action Button:** A persistent WhatsApp icon in the bottom right for customer support.
5. **UI Aesthetics:** 
   * All product images must use `aspect-square`, `object-cover`, and `rounded-2xl` for soft corners.
   * Micro-interactions: Buttons scale down on tap (`active:scale-95`), cards lift on hover.

---

## 📄 Page-by-Page Breakdown

### 1. Home Page
* **Hero Section:** 3D rendered product image (no people), bold headline ("Lotfi Nutrition Store"), and a "Shop Now" CTA.
* **Shop by Category:** Grid of categories. Images must have rounded corners and a 15° rotation effect on hover.
* **Featured Products:** Carousel or grid of top-selling items.
* **Newsletter:** Simple email signup section.

### 2. Shop / Catalog Page
* **Hashtag Filtering System (Chips):**
  * *Exclusive:* #Men, #Women, #Unisex.
  * *Multi-select:* #New, #Hot, #Sale, #Popular.
  * *Categories:* Protein, Creatine, Pre-workout, Vitamins, Packages.
* **Active Filters:** Displayed as removable chips with an 'X'. Includes a "Clear All" button.
* **Product Cards:**
  * Image: Square aspect ratio, rounded corners, frameless transparent PNGs.
  * Badges: "HOT" (orange), "VEGAN" (green), "PACKAGE" (primary color) positioned top-left.
  * Quick Actions: Heart icon (top-right) to toggle favorites.
  * Stock Status: "IN STOCK" (green pill) or "LOW STOCK" (orange pill).
  * Details: Name (clamped to 2 lines), tags, default flavor/size, old price (strikethrough), and current price.
  * Add to Cart: Button that transforms into a checkmark temporarily when clicked.

### 3. Product Details Page
* **Image Gallery:** Large main image (`rounded-2xl`, `object-cover`) with smaller selectable thumbnails.
* **Product Info:** Title, dynamic price (updates based on size), and tags.
* **Selectors:** 
  * Flavor selection (pill buttons).
  * Size selection (pill buttons, tied to specific pricing).
* **Actions:** Quantity counter (min 1) and an animated "Add to Cart" button.
* **Content:** Description and Nutritional Facts.
* **Cross-sell:** "Frequently Bought Together" section.

### 4. Checkout Page
* **Customer Details Form:** First Name, Last Name, Phone (with +213 prefix).
* **Delivery Details Form:** 
  * Wilaya Dropdown: Must include all 58 Algerian Wilayas, each mapped to a specific delivery fee (e.g., Alger: 400 DA, Adrar: 800 DA).
  * Commune, Address.
  * Delivery Method Toggle: Home Delivery vs. Office Delivery.
  * Order Notes.
* **Order Summary:**
  * List of cart items. Users can edit flavor/size directly via dropdowns, adjust quantity, or remove items.
  * Promo code input.
  * Dynamic totals: Subtotal + Wilaya Delivery Fee = Total.
* **Submit:** "Confirm Order" button that simulates API submission and redirects to Success page.

### 5. Order Success Page
* **Confirmation:** Success animation, thank you message, and generated Order ID.
* **Summary Cards:** Customer details (address, phone) and Order details (items, subtotal, delivery, total).
* **Share Action:** Native Web Share API button to share order details (e.g., to Instagram).
* **Navigation:** "Continue Shopping" button.

### 6. Favorites Page
* Grid or list of saved products.
* Product cards must match the Shop page style (rounded corners, aspect-square).
* Actions: Remove from favorites, Add to cart.

### 7. About Us Page
* Store story and mission statement.
* **Visit Us:** Address (Médéa), Phone, Email.
* Real store image (rounded corners).
* List of branches.

---

## 🔌 API Integration Points (Mocked for now, ready for backend)
* `GET /api/products` (with query params for filters)
* `GET /api/products/:id`
* `POST /api/orders` (Submit checkout form + cart data)
* `POST /api/coupons/validate`

## 🚫 Constraints
* NO user authentication/login on the frontend.
* NO online payment gateways (Cash on Delivery only).
* Do NOT translate product names, brands, or technical labels—only static UI elements.
