import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Filter, ShoppingCart, Heart, X, ChevronDown, Check, Search } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../utils/cn';

const filterGroups = [
  {
    id: 'targetAudience',
    label: 'filter.targetAudience',
    options: ['men', 'women', 'unisex']
  },
  {
    id: 'status',
    label: 'filter.status',
    options: ['new', 'bestseller', 'sale', 'popular']
  },
  {
    id: 'category',
    label: 'filter.category',
    options: ['packages', 'protein', 'creatine', 'pre-workout', 'vitamins', 'accessories']
  }
];

export const Shop = () => {
  const location = useLocation();
  const { t } = useLanguage();
  
  const [activeFilters, setActiveFilters] = useState<string[]>(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category')?.toLowerCase();
    // Map old category names to new filter tags if necessary
    const categoryMap: Record<string, string> = {
      'proteins': 'protein',
      'creatine': 'creatine',
      'pre-workout': 'pre-workout',
      'vitamins': 'vitamins',
      'accessories': 'accessories'
    };
    const mappedFilter = categoryParam ? (categoryMap[categoryParam] || categoryParam) : null;
    return mappedFilter ? [mappedFilter] : [];
  });
  
  const [priceRange, setPriceRange] = useState({ min: 0, max: 30000 });
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Keep activeFilters in sync if URL changes while on the page
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category')?.toLowerCase();
    if (categoryParam) {
      const categoryMap: Record<string, string> = {
        'proteins': 'protein',
        'creatine': 'creatine',
        'pre-workout': 'pre-workout',
        'vitamins': 'vitamins',
        'accessories': 'accessories'
      };
      const mappedFilter = categoryMap[categoryParam] || categoryParam;
      if (!activeFilters.includes(mappedFilter)) {
        setActiveFilters([mappedFilter]);
      }
    }
  }, [location]);

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => {
      const isCurrentlyActive = prev.includes(filter);
      
      if (isCurrentlyActive) {
        return prev.filter(f => f !== filter);
      } else {
        // Gender exclusive logic: men, women, and unisex cannot be active together
        let newFilters = [...prev, filter];
        if (filter === 'men') {
          newFilters = newFilters.filter(f => f !== 'women' && f !== 'unisex');
        } else if (filter === 'women') {
          newFilters = newFilters.filter(f => f !== 'men' && f !== 'unisex');
        } else if (filter === 'unisex') {
          newFilters = newFilters.filter(f => f !== 'men' && f !== 'women');
        }
        return newFilters;
      }
    });
  };

  const clearAllFilters = () => {
    setActiveFilters([]);
    setPriceRange({ min: 0, max: 30000 });
  };

  const filteredProducts = products.filter(p => {
    const matchesTags = activeFilters.length === 0 || activeFilters.every(f => p.tags.includes(f));
    const matchesPrice = p.price >= priceRange.min && p.price <= priceRange.max;
    return matchesTags && matchesPrice;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { 
        type: "spring",
        damping: 20,
        stiffness: 100
      } 
    },
    exit: { 
      opacity: 0, 
      scale: 0.9, 
      transition: { duration: 0.2 } 
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-8">
        <motion.div variants={{ initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0, transition: { duration: 0.4 } } }}>
          <h1 className="text-4xl md:text-5xl font-bold text-text-main font-display uppercase tracking-tight mb-2">
            {t('shop.title')}
          </h1>
          <p className="text-text-muted max-w-lg text-lg">
            Fuel your body with the best nutrition in Algeria. Authentic products, guaranteed results.
          </p>
        </motion.div>
        
        {/* Desktop Sort */}
        <motion.div variants={{ initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0, transition: { duration: 0.4 } } }} className="hidden md:flex gap-3">
          <select className="bg-surface text-text-main border border-border-medium rounded-lg py-2 pl-4 pr-10 text-sm font-medium shadow-sm focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer outline-none transition-all hover:border-primary/50">
            <option>{t('shop.sort.featured')}</option>
            <option>{t('shop.sort.priceLowHigh')}</option>
            <option>{t('shop.sort.priceHighLow')}</option>
            <option>{t('shop.sort.rating')}</option>
          </select>
        </motion.div>

        {/* Mobile Filter Button */}
        <motion.div variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0, transition: { duration: 0.4 } } }} className="flex md:hidden gap-3 mt-2">
          <motion.button 
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-surface text-text-main border border-border-medium rounded-xl shadow-sm hover:border-primary text-sm font-bold transition-colors"
          >
            <Filter className="w-4 h-4" /> {t('shop.filters')}
          </motion.button>
        </motion.div>
      </div>

      {/* Desktop Filter Options */}
      <div className="hidden md:block mb-8 space-y-6">
        {filterGroups.map(group => (
          <div key={group.id} className="flex items-center gap-4">
            <span className="text-xs font-bold text-text-muted/70 uppercase tracking-widest min-w-[120px]">
              {t(group.label)}:
            </span>
            <div className="flex flex-wrap gap-2">
              {group.options.map(option => {
                const isActive = activeFilters.includes(option);
                return (
                  <motion.button
                    key={option}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleFilter(option)}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border",
                      isActive 
                        ? "bg-primary border-primary text-white shadow-md shadow-primary/20" 
                        : "bg-surface border-border-medium text-text-muted hover:border-primary/50 hover:text-primary"
                    )}
                  >
                    {t(`filter.${option}`)}
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Desktop Price Slider */}
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-text-muted/70 uppercase tracking-widest min-w-[120px]">
            {t('filter.priceRange')}:
          </span>
          <div className="flex-1 max-w-md flex flex-col gap-2">
            <div className="flex justify-between text-[10px] font-bold text-text-muted uppercase tracking-tighter">
              <span>{priceRange.min.toLocaleString()} DA</span>
              <span>{priceRange.max.toLocaleString()} DA</span>
            </div>
            <div className="relative h-6 flex items-center">
              <div className="absolute w-full h-1.5 bg-surface-hover rounded-full"></div>
              <div 
                className="absolute h-1.5 bg-primary rounded-full"
                style={{ 
                  left: `${(priceRange.min / 30000) * 100}%`, 
                  right: `${100 - (priceRange.max / 30000) * 100}%` 
                }}
              ></div>
              <input 
                type="range" 
                min="0" 
                max="30000" 
                step="500"
                value={priceRange.min}
                onChange={(e) => setPriceRange(prev => ({ ...prev, min: Math.min(Number(e.target.value), prev.max - 1000) }))}
                className="absolute w-full appearance-none bg-transparent pointer-events-none z-20 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-surface [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
              />
              <input 
                type="range" 
                min="0" 
                max="30000" 
                step="500"
                value={priceRange.max}
                onChange={(e) => setPriceRange(prev => ({ ...prev, max: Math.max(Number(e.target.value), prev.min + 1000) }))}
                className="absolute w-full appearance-none bg-transparent pointer-events-none z-20 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-surface [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Active Filter Chips (Visible on both desktop and mobile) */}
      <div className="min-h-[40px] mb-8">
        <AnimatePresence mode="popLayout">
          {activeFilters.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="text-xs font-bold text-text-main mr-2">Active Filters:</span>
              <div className="flex flex-wrap items-center gap-2">
                {activeFilters.map(filter => (
                  <motion.button
                    layout
                    initial={{ scale: 0, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0, opacity: 0, rotate: 10 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    key={filter}
                    onClick={() => toggleFilter(filter)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-hover hover:bg-border-medium text-text-main rounded-full text-xs font-bold transition-colors group shadow-sm"
                  >
                    #{t(`filter.${filter}`)}
                    <X className="w-3 h-3 text-text-muted/70 group-hover:text-text-muted" />
                  </motion.button>
                ))}
                <motion.button 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-primary hover:underline ml-2"
                >
                  {t('filter.clearAll')}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] md:hidden"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-surface rounded-t-3xl z-[100] md:hidden max-h-[85vh] overflow-y-auto shadow-2xl"
            >
              <div className="sticky top-0 bg-surface/80 backdrop-blur-md border-b border-border-light px-6 py-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-black text-text-main">{t('shop.filters')}</h2>
                <button 
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-2 bg-surface-hover rounded-full text-text-muted hover:text-text-main hover:bg-border-medium transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 pb-10 space-y-8">
                {/* Mobile Price Slider */}
                <div>
                  <h3 className="text-sm font-bold text-text-muted/70 uppercase tracking-widest mb-6">
                    {t('filter.priceRange')}
                  </h3>
                  <div className="px-2">
                    <div className="flex justify-between text-xs font-bold text-text-main mb-4">
                      <span className="bg-surface-hover px-3 py-1 rounded-lg">{priceRange.min.toLocaleString()} DA</span>
                      <span className="bg-surface-hover px-3 py-1 rounded-lg">{priceRange.max.toLocaleString()} DA</span>
                    </div>
                    <div className="relative h-10 flex items-center">
                      <div className="absolute w-full h-2 bg-surface-hover rounded-full"></div>
                      <div 
                        className="absolute h-2 bg-primary rounded-full"
                        style={{ 
                          left: `${(priceRange.min / 30000) * 100}%`, 
                          right: `${100 - (priceRange.max / 30000) * 100}%` 
                        }}
                      ></div>
                      <input 
                        type="range" 
                        min="0" 
                        max="30000" 
                        step="500"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, min: Math.min(Number(e.target.value), prev.max - 1000) }))}
                        className="absolute w-full appearance-none bg-transparent pointer-events-none z-20 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-surface [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer"
                      />
                      <input 
                        type="range" 
                        min="0" 
                        max="30000" 
                        step="500"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, max: Math.max(Number(e.target.value), prev.min + 1000) }))}
                        className="absolute w-full appearance-none bg-transparent pointer-events-none z-20 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-surface [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {filterGroups.map(group => (
                  <div key={group.id}>
                    <h3 className="text-sm font-bold text-text-muted/70 uppercase tracking-widest mb-4">
                      {t(group.label)}
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {group.options.map(option => {
                        const isActive = activeFilters.includes(option);
                        return (
                          <motion.button
                            key={option}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => toggleFilter(option)}
                            className={cn(
                              "flex items-center justify-between px-4 py-3 rounded-xl font-bold text-xs transition-all duration-200 border",
                              isActive 
                                ? "bg-primary/10 text-primary border-primary/20" 
                                : "bg-background-alt text-text-muted border-transparent hover:bg-surface-hover"
                            )}
                          >
                            {t(`filter.${option}`)}
                            {isActive && <Check className="w-4 h-4" />}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 mt-4"
                >
                  Show {filteredProducts.length} Products
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                key={product.id}
                className="h-full"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="size-20 bg-surface-hover rounded-full flex items-center justify-center mb-4">
            <Search className="w-10 h-10 text-text-muted/30" />
          </div>
          <h3 className="text-xl font-bold text-text-main">No products found</h3>
          <p className="text-text-muted mt-2">Try adjusting your filters to find what you're looking for.</p>
          <button 
            onClick={clearAllFilters}
            className="mt-6 text-primary font-bold hover:underline"
          >
            Clear all filters
          </button>
        </motion.div>
      )}
    </div>
  );
};
