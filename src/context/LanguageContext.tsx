import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'fr' | 'ar';

interface Translations {
  [key: string]: {
    en: string;
    fr: string;
    ar: string;
  };
}

const translations: Translations = {
  'nav.home': { en: 'Home', fr: 'Accueil', ar: 'الرئيسية' },
  'nav.shop': { en: 'Shop', fr: 'Boutique', ar: 'المتجر' },
  'nav.favorites': { en: 'Favorites', fr: 'Favoris', ar: 'المفضلة' },
  'nav.about': { en: 'About Us', fr: 'À Propos', ar: 'من نحن' },
  'nav.menu': { en: 'Menu', fr: 'Menu', ar: 'القائمة' },
  'footer.proteins': { en: 'Proteins', fr: 'Protéines', ar: 'بروتينات' },
  'footer.preWorkouts': { en: 'Pre-Workouts', fr: 'Pré-Entraînements', ar: 'قبل التمرين' },
  'footer.vitamins': { en: 'Vitamins', fr: 'Vitamines', ar: 'فيتامينات' },
  'footer.weightGainers': { en: 'Weight Gainers', fr: 'Gainers', ar: 'زيادة الوزن' },
  'footer.contactUs': { en: 'Contact Us', fr: 'Contactez-nous', ar: 'اتصل بنا' },
  'footer.shippingPolicy': { en: 'Shipping Policy', fr: 'Politique de Livraison', ar: 'سياسة الشحن' },
  'footer.returns': { en: 'Returns', fr: 'Retours', ar: 'المرتجعات' },
  'footer.faq': { en: 'FAQ', fr: 'FAQ', ar: 'الأسئلة الشائعة' },
  'banner.shipping': { en: 'Free shipping on orders over 5000 DZD 🚚', fr: 'Livraison gratuite pour les commandes de plus de 5000 DZD 🚚', ar: 'توصيل مجاني للطلبات التي تزيد عن 5000 دج 🚚' },
  'search.placeholder': { en: 'Search supplements...', fr: 'Rechercher des suppléments...', ar: 'ابحث عن المكملات...' },
  'cart.empty': { en: 'Your cart is empty', fr: 'Votre panier est vide', ar: 'سلة التسوق فارغة' },
  'cart.emptyDesc': { en: 'Looks like you haven\'t added any products yet.', fr: 'On dirait que vous n\'avez encore ajouté aucun produit.', ar: 'يبدو أنك لم تقم بإضافة أي منتجات بعد.' },
  'cart.startShopping': { en: 'Start Shopping', fr: 'Commencer vos achats', ar: 'ابدأ التسوق' },
  'checkout.title': { en: 'Checkout', fr: 'Paiement', ar: 'الدفع' },
  'checkout.subtitle': { en: 'Complete your shipping details below to finalize your order.', fr: 'Complétez vos informations de livraison ci-dessous pour finaliser votre commande.', ar: 'أكمل تفاصيل الشحن أدناه لإتمام طلبك.' },
  'checkout.personalDetails': { en: 'Personal Details', fr: 'Détails Personnels', ar: 'التفاصيل الشخصية' },
  'checkout.firstName': { en: 'First Name', fr: 'Prénom', ar: 'الاسم' },
  'checkout.lastName': { en: 'Last Name', fr: 'Nom', ar: 'اللقب' },
  'checkout.phone': { en: 'Phone Number', fr: 'Numéro de Téléphone', ar: 'رقم الهاتف' },
  'checkout.deliveryAddress': { en: 'Delivery Address', fr: 'Adresse de Livraison', ar: 'عنوان التوصيل' },
  'checkout.wilaya': { en: 'Wilaya', fr: 'Wilaya', ar: 'الولاية' },
  'checkout.commune': { en: 'Commune', fr: 'Commune', ar: 'البلدية' },
  'checkout.address': { en: 'Address', fr: 'Adresse', ar: 'العنوان' },
  'checkout.deliveryType': { en: 'Delivery Location Type', fr: 'Type de Lieu de Livraison', ar: 'نوع مكان التوصيل' },
  'checkout.homeDelivery': { en: 'Home Delivery', fr: 'Livraison à Domicile', ar: 'توصيل للمنزل' },
  'checkout.officeDelivery': { en: 'Office / Work', fr: 'Bureau / Travail', ar: 'المكتب / العمل' },
  'checkout.notes': { en: 'Delivery Notes (Optional)', fr: 'Notes de Livraison (Optionnel)', ar: 'ملاحظات التوصيل (اختياري)' },
  'checkout.notesPlaceholder': { en: 'E.g. Call before arrival, leave at reception...', fr: 'Ex. Appeler avant l\'arrivée, laisser à la réception...', ar: 'مثال: اتصل قبل الوصول، اترك في الاستقبال...' },
  'checkout.orderSummary': { en: 'Order Summary', fr: 'Résumé de la Commande', ar: 'ملخص الطلب' },
  'checkout.itemsInCart': { en: 'items in cart', fr: 'articles dans le panier', ar: 'عناصر في السلة' },
  'checkout.promoCode': { en: 'Promo Code', fr: 'Code Promo', ar: 'رمز ترويجي' },
  'checkout.apply': { en: 'Apply', fr: 'Appliquer', ar: 'تطبيق' },
  'checkout.subtotal': { en: 'Subtotal', fr: 'Sous-total', ar: 'المجموع الفرعي' },
  'checkout.delivery': { en: 'Delivery', fr: 'Livraison', ar: 'التوصيل' },
  'checkout.total': { en: 'Total', fr: 'Total', ar: 'المجموع' },
  'checkout.placeOrder': { en: 'Place Order', fr: 'Passer la Commande', ar: 'تأكيد الطلب' },
  'checkout.remove': { en: 'Remove', fr: 'Retirer', ar: 'إزالة' },
  'product.addToCart': { en: 'Add to Cart', fr: 'Ajouter au Panier', ar: 'أضف إلى السلة' },
  'product.orderNow': { en: 'Order Now', fr: 'Commander', ar: 'اطلب الآن' },
  'product.description': { en: 'Product Description', fr: 'Description du Produit', ar: 'وصف المنتج' },
  'product.reviews': { en: 'reviews', fr: 'avis', ar: 'تقييمات' },
  'product.added': { en: 'added to cart!', fr: 'ajouté au panier !', ar: 'تمت الإضافة إلى السلة!' },
  'product.flavor': { en: 'Flavor', fr: 'Saveur', ar: 'النكهة' },
  'product.size': { en: 'Size', fr: 'Taille', ar: 'الحجم' },
  'product.quantity': { en: 'Quantity', fr: 'Quantité', ar: 'الكمية' },
  'favorites.title': { en: 'Your Favorites', fr: 'Vos Favoris', ar: 'مفضلاتك' },
  'favorites.savedItems': { en: 'saved items', fr: 'articles enregistrés', ar: 'عناصر محفوظة' },
  'favorites.empty': { en: 'No favorites yet', fr: 'Aucun favori pour l\'instant', ar: 'لا توجد مفضلات بعد' },
  'favorites.emptyDesc': { en: 'Save your favorite products to view them later.', fr: 'Enregistrez vos produits préférés pour les voir plus tard.', ar: 'احفظ منتجاتك المفضلة لمشاهدتها لاحقًا.' },
  'favorites.explore': { en: 'Explore Products', fr: 'Explorer les Produits', ar: 'استكشف المنتجات' },
  'success.title': { en: 'Order Confirmed!', fr: 'Commande Confirmée !', ar: 'تم تأكيد الطلب!' },
  'success.thankYou': { en: 'Thank you', fr: 'Merci', ar: 'شكراً لك' },
  'success.message': { en: 'Your order has been received and is being processed.', fr: 'Votre commande a été reçue et est en cours de traitement.', ar: 'تم استلام طلبك وهو قيد المعالجة.' },
  'success.orderNumber': { en: 'Order Number', fr: 'Numéro de Commande', ar: 'رقم الطلب' },
  'success.date': { en: 'Date', fr: 'Date', ar: 'التاريخ' },
  'success.continueShopping': { en: 'Continue Shopping', fr: 'Continuer vos achats', ar: 'مواصلة التسوق' },
  'success.shareOrder': { en: 'Share Order', fr: 'Partager la Commande', ar: 'مشاركة الطلب' },
  'footer.desc': { en: 'Your trusted source for premium supplements in Algeria. Authentic products, fast delivery.', fr: 'Votre source de confiance pour les suppléments premium en Algérie. Produits authentiques, livraison rapide.', ar: 'مصدرك الموثوق للمكملات الغذائية الممتازة في الجزائر. منتجات أصلية، توصيل سريع.' },
  'footer.shop': { en: 'Shop', fr: 'Boutique', ar: 'المتجر' },
  'footer.support': { en: 'Support', fr: 'Support', ar: 'الدعم' },
  'footer.contact': { en: 'Contact', fr: 'Contact', ar: 'اتصل بنا' },
  'footer.rights': { en: 'All rights reserved.', fr: 'Tous droits réservés.', ar: 'جميع الحقوق محفوظة.' },
  'menu.language': { en: 'Language', fr: 'Langue', ar: 'اللغة' },
  'menu.close': { en: 'Close', fr: 'Fermer', ar: 'إغلاق' },
  'home.hero.title': { en: 'Lotfi Nutrition', fr: 'Lotfi Nutrition', ar: 'متجر لطفي' },
  'home.hero.titleHighlight': { en: 'Store', fr: 'Store', ar: 'للمكملات' },
  'home.hero.subtitle': { en: 'Premium supplements for serious athletes. Authentic products, fast delivery across Algeria.', fr: 'Suppléments premium pour les athlètes sérieux. Produits authentiques, livraison rapide à travers l\'Algérie.', ar: 'مكملات غذائية ممتازة للرياضيين الجادين. منتجات أصلية، توصيل سريع في جميع أنحاء الجزائر.' },
  'home.hero.cta1': { en: 'Shop Now', fr: 'Acheter', ar: 'تسوق الآن' },
  'home.hero.cta2': { en: 'View Offers', fr: 'Voir les Offres', ar: 'عرض العروض' },
  'home.features.auth.title': { en: '100% Authentic', fr: '100% Authentique', ar: 'أصلي 100%' },
  'home.features.auth.desc': { en: 'Direct from official distributors', fr: 'Direct des distributeurs officiels', ar: 'مباشرة من الموزعين الرسميين' },
  'home.features.delivery.title': { en: 'Fast Delivery', fr: 'Livraison Rapide', ar: 'توصيل سريع' },
  'home.features.delivery.desc': { en: '24-48h across 58 wilayas', fr: '24-48h à travers 58 wilayas', ar: '24-48 ساعة عبر 58 ولاية' },
  'home.features.support.title': { en: 'Expert Support', fr: 'Support Expert', ar: 'دعم الخبراء' },
  'home.features.support.desc': { en: 'Free consultation available', fr: 'Consultation gratuite disponible', ar: 'استشارة مجانية متاحة' },
  'home.categories.title': { en: 'Shop by Category', fr: 'Acheter par Catégorie', ar: 'تسوق حسب الفئة' },
  'home.trending.title': { en: 'Trending Now', fr: 'Tendance Actuelle', ar: 'الرائج الآن' },
  'home.trending.viewAll': { en: 'View All', fr: 'Voir Tout', ar: 'عرض الكل' },
  'shop.title': { en: 'All Products', fr: 'Tous les Produits', ar: 'جميع المنتجات' },
  'shop.filters': { en: 'Filters', fr: 'Filtres', ar: 'عوامل التصفية' },
  'shop.categories': { en: 'Categories', fr: 'Catégories', ar: 'الفئات' },
  'shop.priceRange': { en: 'Price Range', fr: 'Gamme de Prix', ar: 'نطاق السعر' },
  'shop.sort.featured': { en: 'Featured', fr: 'En Vedette', ar: 'متميز' },
  'shop.sort.priceLowHigh': { en: 'Price: Low to High', fr: 'Prix: Croissant', ar: 'السعر: من الأقل للأعلى' },
  'shop.sort.priceHighLow': { en: 'Price: High to Low', fr: 'Prix: Décroissant', ar: 'السعر: من الأعلى للأقل' },
  'shop.sort.rating': { en: 'Highest Rated', fr: 'Mieux Noté', ar: 'الأعلى تقييماً' },
  'filter.men': { en: 'Men', fr: 'Hommes', ar: 'للرجال' },
  'filter.women': { en: 'Women', fr: 'Femmes', ar: 'للبنات' },
  'filter.unisex': { en: 'Men/Women', fr: 'Hommes/Femmes', ar: 'للجنسين' },
  'filter.new': { en: 'New', fr: 'Nouveau', ar: 'جديد' },
  'filter.bestseller': { en: 'Bestseller', fr: 'Meilleure Vente', ar: 'الأكثر مبيعاً' },
  'filter.sale': { en: 'Sale', fr: 'Promotion', ar: 'تخفيضات' },
  'filter.popular': { en: 'Popular', fr: 'Populaire', ar: 'الأكثر شيوعاً' },
  'filter.protein': { en: 'Protein', fr: 'Protéine', ar: 'بروتين' },
  'filter.creatine': { en: 'Creatine', fr: 'Créatine', ar: 'كرياتين' },
  'filter.pre-workout': { en: 'Pre-workout', fr: 'Pré-entraînement', ar: 'قبل التمرين' },
  'filter.vitamins': { en: 'Vitamins', fr: 'Vitamines', ar: 'فيتامينات' },
  'filter.accessories': { en: 'Accessories', fr: 'Accessoires', ar: 'إكسسوارات' },
  'filter.clearAll': { en: 'Clear All', fr: 'Tout Effacer', ar: 'مسح الكل' },
  'filter.targetAudience': { en: 'Target Audience', fr: 'Public Cible', ar: 'الجمهور المستهدف' },
  'filter.status': { en: 'Status', fr: 'Statut', ar: 'الحالة' },
  'filter.category': { en: 'Category', fr: 'Catégorie', ar: 'الفئة' },
  'filter.priceRange': { en: 'Price Range', fr: 'Tranche de Prix', ar: 'نطاق السعر' },
  'filter.min': { en: 'Min', fr: 'Min', ar: 'الأدنى' },
  'filter.max': { en: 'Max', fr: 'Max', ar: 'الأقصى' },
  'filter.packages': { en: 'Packages', fr: 'Packs', ar: 'باكجات' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir: language === 'ar' ? 'rtl' : 'ltr' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
