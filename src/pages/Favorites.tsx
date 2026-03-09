import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, ShoppingCart, Plus, Trash2, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { products } from '../data/products';
import { cn } from '../utils/cn';

export const Favorites = () => {
  const { favorites, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});
  
  // Get the full product objects for the favorite IDs
  const favoriteProducts = products.filter(product => favorites.includes(product.id));

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    
    const defaultSize = product.sizes?.[0] || '1kg';
    const currentPrice = product.sizePrices?.[defaultSize] || product.price;
    
    addToCart({
      productId: product.id,
      name: product.name,
      price: currentPrice,
      image: product.image,
      flavor: product.flavors?.[0] || 'Unflavored',
      size: defaultSize,
      quantity: 1
    });

    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-xl">
          <Heart className="w-6 h-6" fill="currentColor" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-text-main tracking-tight">{t('favorites.title')}</h1>
          <p className="text-text-muted text-sm mt-1">{favorites.length} saved items</p>
        </div>
      </div>

      {favoriteProducts.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 px-4 text-center bg-surface rounded-3xl border border-border-light shadow-sm"
        >
          <div className="w-24 h-24 bg-background-alt rounded-full flex items-center justify-center mb-6">
            <Heart className="w-10 h-10 text-text-muted/30" />
          </div>
          <h2 className="text-2xl font-bold text-text-main mb-2">{t('favorites.empty')}</h2>
          <p className="text-text-muted mb-8 max-w-md">
            {t('favorites.emptyDesc')}
          </p>
          <Link 
            to="/shop"
            className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-primary/30 flex items-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            {t('favorites.explore')}
          </Link>
        </motion.div>
      ) : (
        <div className="flex flex-col gap-4">
          <AnimatePresence>
            {favoriteProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <Link 
                  to={`/product/${product.id}`} 
                  className="group bg-surface rounded-[20px] shadow-sm hover:shadow-md hover:shadow-primary/5 transition-all duration-300 border border-border-light flex overflow-hidden relative"
                >
                  {/* Image Section (Left) */}
                  <div className="relative w-32 sm:w-48 shrink-0 bg-background-alt p-2 flex items-center justify-center overflow-hidden">
                    {product.isHot && <div className="absolute top-2 left-2 z-10 bg-[#ff5724] text-white text-[10px] font-bold px-2 py-1 rounded-md tracking-wider shadow-sm">HOT</div>}
                    {product.isVegan && !product.isHot && <div className="absolute top-2 left-2 z-10 bg-[#059669] text-white text-[10px] font-bold px-2 py-1 rounded-md tracking-wider shadow-sm">VEGAN</div>}
                    
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full aspect-square object-cover drop-shadow-sm transform group-hover:scale-105 transition-transform duration-500 rounded-2xl" 
                    />
                    
                    <div className={cn(
                      "absolute bottom-2 left-2 flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold tracking-wide transition-colors backdrop-blur-md",
                      product.stock === 'In Stock' 
                        ? "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400" 
                        : "bg-orange-500/15 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400"
                    )}>
                      <span className={cn("size-1.5 rounded-full", product.stock === 'In Stock' ? "bg-emerald-500" : "bg-orange-500")}></span>
                      <span className="hidden sm:inline">{product.stock.toUpperCase()}</span>
                    </div>
                  </div>

                  {/* Details Section (Right) */}
                  <div className="p-4 sm:p-5 flex flex-col flex-grow bg-surface min-w-0">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <h3 className="text-text-main font-bold text-[16px] sm:text-[18px] leading-tight group-hover:text-primary transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                      <button 
                        className="p-2 -mr-2 -mt-2 rounded-full text-text-muted/30 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors shrink-0"
                        onClick={(e) => { 
                          e.preventDefault(); 
                          toggleFavorite(product.id); 
                        }}
                        aria-label="Remove from favorites"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <p className="text-text-muted text-[13px] mb-4">
                      {product.flavors?.[0] || 'Unflavored'} • {product.sizes?.[0] || '1kg'}
                    </p>
                    
                    <div className="mt-auto flex items-end justify-between gap-2">
                      <div className="flex flex-col">
                        {product.originalPrice && (
                          <span className="text-[12px] text-text-muted/70 line-through leading-none mb-1">
                            {product.originalPrice.toLocaleString()} DA
                          </span>
                        )}
                        <span className="text-[18px] sm:text-[22px] font-bold text-text-main leading-none">
                          {(product.sizePrices?.[product.sizes?.[0] || '1kg'] || product.price).toLocaleString()} DA
                        </span>
                      </div>
                      <button 
                        className={cn(
                          "w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] sm:rounded-[14px] flex items-center justify-center shadow-md transition-all active:scale-95 shrink-0 relative overflow-hidden",
                          addedItems[product.id] ? "bg-[#059669] text-white" : "bg-[#ff5724] text-white hover:bg-[#e04110]"
                        )}
                        onClick={(e) => handleAddToCart(e, product)}
                        disabled={addedItems[product.id]}
                      >
                        <div className={cn(
                          "absolute inset-0 flex items-center justify-center transition-transform duration-300",
                          addedItems[product.id] ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                        )}>
                          <Check className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                        <div className={cn(
                          "absolute inset-0 flex items-center justify-center transition-transform duration-300",
                          addedItems[product.id] ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
                        )}>
                          <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
                          <Plus className="w-2.5 h-2.5 sm:w-3 sm:h-3 absolute top-[10px] right-[8px] sm:top-[14px] sm:right-[12px] stroke-[4]" />
                        </div>
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
