import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Plus, Check } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../utils/cn';

interface ProductCardProps {
  product: any;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const isFav = isFavorite(product.id);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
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

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  return (
    <Link 
      to={`/product/${product.id}`} 
      className="group bg-surface rounded-[20px] shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-border-light flex flex-col overflow-hidden relative h-full"
    >
      <div className="relative aspect-[4/5] bg-background-alt p-2 sm:p-3 flex items-center justify-center overflow-hidden">
        {product.isPackage && <div className="absolute top-2 left-2 z-10 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-md tracking-wider shadow-sm">PACKAGE</div>}
        {product.isHot && !product.isPackage && <div className="absolute top-2 left-2 z-10 bg-[#ff5724] text-white text-[10px] font-bold px-2 py-1 rounded-md tracking-wider shadow-sm">HOT</div>}
        {product.isVegan && !product.isHot && !product.isPackage && <div className="absolute top-2 left-2 z-10 bg-[#059669] text-white text-[10px] font-bold px-2 py-1 rounded-md tracking-wider shadow-sm">VEGAN</div>}
        <button 
          className={cn(
            "absolute top-2 right-2 z-10 p-2 rounded-full bg-surface/80 backdrop-blur-sm transition-colors shadow-sm hover:scale-110 active:scale-95",
            isFav ? "text-red-500" : "text-text-muted/70 hover:text-red-500"
          )}
          onClick={(e) => { 
            e.preventDefault(); 
            toggleFavorite(product.id); 
          }}
        >
          <Heart className="w-5 h-5" fill={isFav ? "currentColor" : "none"} />
        </button>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full aspect-square object-cover drop-shadow-md transform group-hover:scale-105 transition-transform duration-500 rounded-2xl" 
        />
        <div className="absolute bottom-2 left-2 right-2 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-1.5 pointer-events-none">
          <div className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide transition-colors w-fit pointer-events-auto backdrop-blur-md",
            product.stock === 'In Stock' 
              ? "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400" 
              : "bg-orange-500/15 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400"
          )}>
            <span className={cn("size-1.5 rounded-full", product.stock === 'In Stock' ? "bg-emerald-500" : "bg-orange-500")}></span>
            {product.stock.toUpperCase()}
          </div>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow bg-surface">
        <h3 className="text-text-main font-bold text-[15px] sm:text-[16px] leading-tight mb-1 group-hover:text-primary transition-colors line-clamp-2">
          {product.name}
        </h3>
        <div className="flex flex-wrap gap-1 mb-2">
          {product.tags.slice(0, 2).map((tag: string) => (
            <span key={tag} className="text-[9px] font-bold text-text-muted/70 uppercase tracking-tighter">
              #{t(`filter.${tag}`)}
            </span>
          ))}
        </div>
        {product.isPackage ? (
          <p className="text-text-muted text-[11px] sm:text-[12px] mb-4 line-clamp-1">
            {product.includedProducts?.length} Items Included
          </p>
        ) : (
          <p className="text-text-muted text-[11px] sm:text-[12px] mb-4">
            {product.flavors?.[0] || 'Unflavored'} • {product.sizes?.[0] || '1kg'}
          </p>
        )}
        <div className="mt-auto flex items-end justify-between gap-2">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-[11px] sm:text-[12px] text-text-muted/70 line-through leading-none mb-1">
                {product.originalPrice.toLocaleString()} DA
              </span>
            )}
            <span className="text-[18px] sm:text-[20px] font-bold text-text-main leading-none">
              {(product.sizePrices?.[product.sizes?.[0] || '1kg'] || product.price).toLocaleString()} DA
            </span>
          </div>
          <button 
            className={cn(
              "w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] sm:rounded-[14px] flex items-center justify-center shadow-md transition-all active:scale-95 shrink-0 relative overflow-hidden",
              isAdded ? "bg-[#059669] text-white" : "bg-[#ff5724] text-white hover:bg-[#e04110]"
            )}
            onClick={handleAddToCart}
            disabled={isAdded}
          >
            <div className={cn(
              "absolute inset-0 flex items-center justify-center transition-transform duration-300",
              isAdded ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            )}>
              <Check className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className={cn(
              "absolute inset-0 flex items-center justify-center transition-transform duration-300",
              isAdded ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
            )}>
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              <Plus className="w-2.5 h-2.5 sm:w-3 sm:h-3 absolute top-[10px] right-[8px] sm:top-[14px] sm:right-[12px] stroke-[4]" />
            </div>
          </button>
        </div>
      </div>
    </Link>
  );
};
