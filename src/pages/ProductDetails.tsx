import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Minus, Plus, ShoppingCart, Check, PlayCircle, Heart } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../utils/cn';

const getFlavorColor = (flavor: string) => {
  const f = flavor.toLowerCase();
  if (f.includes('chocolate')) return 'bg-[#5c4033]';
  if (f.includes('vanilla')) return 'bg-[#f3e5ab]';
  if (f.includes('strawberry')) return 'bg-[#ffb6c1]';
  if (f.includes('cookies')) return 'bg-[#d2b48c]';
  if (f.includes('banana')) return 'bg-[#ffe135]';
  if (f.includes('berry')) return 'bg-[#8a2be2]';
  if (f.includes('apple')) return 'bg-[#8db600]';
  if (f.includes('mango')) return 'bg-[#ffcd3c]';
  if (f.includes('punch')) return 'bg-[#ff003f]';
  if (f.includes('watermelon')) return 'bg-[#fc6c85]';
  if (f.includes('lemon')) return 'bg-[#fff700]';
  if (f.includes('peach')) return 'bg-[#ffe5b4]';
  if (f.includes('unflavored')) return 'bg-slate-200';
  return 'bg-slate-300';
};

const getShortFlavorName = (flavor: string) => {
  const f = flavor.toLowerCase();
  if (f.includes('chocolate')) return 'Chocolate';
  if (f.includes('vanilla')) return 'Vanilla';
  if (f.includes('strawberry')) return 'Strawberry';
  if (f.includes('cookies')) return 'Cookies';
  if (f.includes('banana')) return 'Banana';
  if (f.includes('berry')) return 'Berry';
  if (f.includes('apple')) return 'Apple';
  if (f.includes('mango')) return 'Mango';
  if (f.includes('punch')) return 'Punch';
  if (f.includes('watermelon')) return 'Watermelon';
  if (f.includes('lemon')) return 'Lemon';
  if (f.includes('peach')) return 'Peach';
  if (f.includes('unflavored')) return 'Unflavored';
  return flavor.split(' ')[0];
};

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { t } = useLanguage();
  const product = products.find(p => p.id === id) || products[4]; // fallback to Ultra Whey Isolate

  const [selectedFlavor, setSelectedFlavor] = useState(product.flavors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [activeImage, setActiveImage] = useState(product.image);

  const isFav = isFavorite(product.id);
  const currentPrice = product.sizePrices?.[selectedSize] || product.price;

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart({
      productId: product.id,
      name: product.name,
      price: currentPrice,
      image: product.image,
      flavor: selectedFlavor,
      size: selectedSize,
      quantity
    });
    
    setTimeout(() => {
      setIsAdding(false);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    }, 600);
  };

  const handleOrderNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Floating Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 20, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-0 left-1/2 z-50 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3"
          >
            <div className="bg-green-500 rounded-full p-1">
              <Check className="w-4 h-4 text-white" />
            </div>
            <span className="font-medium text-sm">{product.name} {t('product.added')}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="flex mb-8 text-sm">
        <ol className="flex items-center space-x-2">
          <li><Link to="/" className="text-text-muted hover:text-primary transition-colors">{t('nav.home')}</Link></li>
          <li className="text-text-muted/70">/</li>
          <li><Link to="/shop" className="text-text-muted hover:text-primary transition-colors">{product.category}</Link></li>
          <li className="text-text-muted/70">/</li>
          <li className="text-text-main font-medium">{product.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Images */}
        <div className="flex flex-col gap-4">
          <motion.div 
            variants={{
              initial: { opacity: 0, scale: 0.95 },
              animate: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
            }}
            className="relative w-full aspect-square bg-surface rounded-2xl flex items-center justify-center overflow-hidden group shadow-sm border border-border-light"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-background-alt to-surface z-0"></div>
            <div className="relative z-10 w-full h-full transition-transform duration-500 group-hover:scale-105">
              <img src={activeImage} alt={product.name} className="w-full h-full object-cover drop-shadow-2xl" />
            </div>
            {product.isHot && (
              <div className="absolute top-6 left-6 z-20 bg-primary/10 backdrop-blur-sm border border-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                Best Seller
              </div>
            )}
          </motion.div>
          
          {product.images && product.images.length > 0 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={cn(
                    "aspect-square rounded-xl bg-surface border-2 overflow-hidden relative transition-all",
                    activeImage === img ? "border-primary" : "border-transparent hover:border-border-medium"
                  )}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
              <button className="aspect-square rounded-xl bg-surface border border-transparent hover:border-border-medium p-2 overflow-hidden relative transition-all flex items-center justify-center">
                <PlayCircle className="text-text-muted/70 w-8 h-8" />
              </button>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="mb-2 flex items-center gap-2">
            <span className={cn(
              "text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 transition-colors",
              product.stock === 'In Stock' 
                ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400" 
                : "bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400"
            )}>
              <span className={cn("size-1.5 rounded-full", product.stock === 'In Stock' ? "bg-emerald-500" : "bg-orange-500")}></span>
              {product.stock}
            </span>
            <div className="flex items-center text-yellow-400 text-sm gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn("w-4 h-4", i < Math.floor(product.rating) ? "fill-current" : "")} />
              ))}
              <span className="text-text-muted ml-1 text-xs">({product.reviews} reviews)</span>
            </div>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-text-main leading-tight mb-2">{product.name}</h1>
          
          {/* Product Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {product.tags.map(tag => (
              <span 
                key={tag} 
                className="px-3 py-1 bg-surface-hover text-text-muted rounded-full text-[10px] font-bold uppercase tracking-wider border border-border-medium"
              >
                #{t(`filter.${tag}`)}
              </span>
            ))}
          </div>

          <p className="text-text-muted text-sm md:text-base mb-6 leading-relaxed">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary">{currentPrice.toLocaleString()} DZD</span>
              {product.originalPrice && (
                <span className="text-lg text-text-muted/70 line-through decoration-text-muted/50">{product.originalPrice.toLocaleString()} DZD</span>
              )}
            </div>
            <button 
              onClick={() => toggleFavorite(product.id)}
              className={cn(
                "p-3 rounded-full transition-colors shadow-sm border",
                isFav ? "bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-900/30 text-red-500" : "bg-surface border-border-medium text-text-muted/70 hover:text-red-500 hover:border-red-200 dark:hover:border-red-900/50"
              )}
            >
              <Heart className="w-6 h-6" fill={isFav ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="space-y-6 mb-8">
            {product.isPackage ? (
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-sm font-semibold text-text-main">Included Products</label>
                </div>
                <div className="flex flex-col gap-3">
                  {product.includedProducts?.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 rounded-xl border border-border-medium bg-background-alt">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 text-primary" strokeWidth={3} />
                      </div>
                      <span className="text-sm font-bold text-text-main">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div>
                  <div className="flex justify-between mb-3">
                    <label className="text-sm font-semibold text-text-main">{t('product.flavor')}</label>
                    <span className="text-xs text-primary font-medium">{selectedFlavor}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {product.flavors.map(flavor => {
                      const isSelected = selectedFlavor === flavor;
                      return (
                        <button 
                          key={flavor}
                          onClick={() => setSelectedFlavor(flavor)}
                          className={cn(
                            "group relative flex flex-col items-center justify-center p-4 rounded-xl transition-all",
                            isSelected 
                              ? "border-2 border-primary bg-primary/5" 
                              : "border border-border-medium hover:border-border-light bg-surface"
                          )}
                        >
                          <div className={cn("w-6 h-6 rounded-full mb-2 shadow-sm", getFlavorColor(flavor))} />
                          <span className={cn("text-sm font-bold", isSelected ? "text-text-main" : "text-text-muted group-hover:text-text-main")}>
                            {getShortFlavorName(flavor)}
                          </span>
                          {isSelected && (
                            <div className="absolute top-2 right-2 bg-primary rounded-full p-0.5">
                              <Check className="text-white w-3 h-3" strokeWidth={3} />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-3">
                    <label className="text-sm font-semibold text-text-main">{t('product.size')}</label>
                  </div>
                  <div className="flex gap-3">
                    {product.sizes.map(size => (
                      <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "flex-1 py-3 px-4 rounded-xl transition-all text-sm flex items-center justify-center gap-2 relative",
                          selectedSize === size
                            ? "border-2 border-primary bg-primary/5 text-primary font-bold"
                            : "border border-border-medium bg-surface text-text-muted font-medium hover:border-border-light hover:text-text-main"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="flex gap-4 mb-8">
            <div className="flex items-center rounded-xl bg-surface-hover h-14 px-2 shrink-0">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="size-10 flex items-center justify-center text-text-muted hover:text-text-main transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="w-8 text-center font-bold text-text-main">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="size-10 flex items-center justify-center text-text-muted hover:text-text-main transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <button 
              onClick={handleOrderNow}
              disabled={isAdding}
              className="flex-1 h-14 bg-primary hover:bg-orange-600 active:scale-[0.98] text-white rounded-xl font-bold text-lg shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition-all disabled:opacity-70"
            >
              {isAdding ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                  <ShoppingCart className="w-5 h-5" />
                </motion.div>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  {t('product.orderNow')}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
