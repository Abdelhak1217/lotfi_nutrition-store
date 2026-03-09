import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, Home, Store, Heart, Info, MessageCircle, ChevronRight, MapPin, Phone, Mail, X, Globe, Moon, Sun } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/cn';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1, 
    transition: { 
      duration: 0.3,
      staggerChildren: 0.1
    } 
  },
  exit: { opacity: 0, transition: { duration: 0.2 } }
};

export const Layout = () => {
  const { cartCount } = useCart();
  const { favorites } = useFavorites();
  const { language, setLanguage, t, dir } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Slide-out Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60]"
            />
            <motion.div
              initial={{ x: dir === 'rtl' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: dir === 'rtl' ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={cn(
                "fixed top-0 bottom-0 w-80 bg-surface z-[70] shadow-2xl flex flex-col transition-colors",
                dir === 'rtl' ? "left-0" : "right-0"
              )}
            >
              <div className="p-6 border-b border-border-light flex justify-between items-center">
                <h2 className="text-xl font-bold flex items-center gap-2 text-text-main">
                  <Menu className="w-5 h-5" /> {t('nav.menu')}
                </h2>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-surface-hover rounded-full transition-colors text-text-main">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 flex-grow overflow-y-auto">
                <div className="mb-8">
                  <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Globe className="w-4 h-4" /> {t('menu.language')}
                  </h3>
                  <div className="space-y-2">
                    <button 
                      onClick={() => { setLanguage('ar'); setIsMenuOpen(false); }}
                      className={cn("w-full text-left px-4 py-3 rounded-xl transition-colors font-medium text-text-main", language === 'ar' ? "bg-primary/10 text-primary" : "hover:bg-surface-hover")}
                    >
                      العربية
                    </button>
                    <button 
                      onClick={() => { setLanguage('fr'); setIsMenuOpen(false); }}
                      className={cn("w-full text-left px-4 py-3 rounded-xl transition-colors font-medium text-text-main", language === 'fr' ? "bg-primary/10 text-primary" : "hover:bg-surface-hover")}
                    >
                      Français
                    </button>
                    <button 
                      onClick={() => { setLanguage('en'); setIsMenuOpen(false); }}
                      className={cn("w-full text-left px-4 py-3 rounded-xl transition-colors font-medium text-text-main", language === 'en' ? "bg-primary/10 text-primary" : "hover:bg-surface-hover")}
                    >
                      English
                    </button>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                    {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />} {t('menu.theme') || 'Dark Mode'}
                  </h3>
                  <button 
                    onClick={toggleTheme}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl transition-colors font-medium hover:bg-surface-hover text-text-main border border-border-light"
                  >
                    <span className="flex items-center gap-2">
                      {theme === 'dark' ? <Moon className="w-4 h-4 text-primary" /> : <Sun className="w-4 h-4 text-primary" />}
                      {t('menu.theme') || 'Dark Mode'}
                    </span>
                    <div className={cn("w-10 h-6 rounded-full p-1 transition-colors", theme === 'dark' ? "bg-primary" : "bg-border-medium")}>
                      <div className={cn("w-4 h-4 rounded-full bg-white transition-transform", theme === 'dark' ? "translate-x-4" : "translate-x-0")} />
                    </div>
                  </button>
                </div>
                
                <div className="lg:hidden">
                  <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4">Navigation</h3>
                  <div className="space-y-2">
                    <Link onClick={() => setIsMenuOpen(false)} to="/" className="block px-4 py-3 hover:bg-surface-hover rounded-xl font-medium text-text-main">{t('nav.home')}</Link>
                    <Link onClick={() => setIsMenuOpen(false)} to="/shop" className="block px-4 py-3 hover:bg-surface-hover rounded-xl font-medium text-text-main">{t('nav.shop')}</Link>
                    <Link onClick={() => setIsMenuOpen(false)} to="/favorites" className="block px-4 py-3 hover:bg-surface-hover rounded-xl font-medium text-text-main">{t('nav.favorites')}</Link>
                    <Link onClick={() => setIsMenuOpen(false)} to="/about" className="block px-4 py-3 hover:bg-surface-hover rounded-xl font-medium text-text-main">{t('nav.about')}</Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Top Banner */}
      <div className="bg-[#181210] text-white px-4 py-2 text-center text-sm font-medium relative z-50">
        <p className="inline-block">{t('banner.shipping')}</p>
      </div>

      {/* Header */}
      <header className={cn(
        "sticky top-0 z-40 bg-background-light/95 backdrop-blur-sm border-b transition-all duration-300 px-4 md:px-10 py-4",
        isScrolled ? "border-border-medium shadow-sm" : "border-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="size-8 text-primary group-hover:scale-110 transition-transform">
              <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z"></path>
              </svg>
            </div>
            <h1 className="text-xl md:text-2xl font-black tracking-tighter text-text-main">Lotfi<span className="text-primary">Nutrition</span></h1>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/" className={cn("font-semibold hover:text-primary transition-colors", location.pathname === '/' ? "text-primary" : "text-text-main")}>{t('nav.home')}</Link>
            <Link to="/shop" className={cn("font-semibold hover:text-primary transition-colors", location.pathname === '/shop' ? "text-primary" : "text-text-muted")}>{t('nav.shop')}</Link>
            <Link to="/favorites" className={cn("font-semibold hover:text-primary transition-colors", location.pathname === '/favorites' ? "text-primary" : "text-text-muted")}>{t('nav.favorites')}</Link>
            <Link to="/about" className={cn("font-semibold hover:text-primary transition-colors", location.pathname === '/about' ? "text-primary" : "text-text-muted")}>{t('nav.about')}</Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-background-alt rounded-full px-4 h-10 w-64 border border-transparent focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 transition-all">
              <Search className="text-text-muted w-5 h-5 mr-2" />
              <input type="text" placeholder={t('search.placeholder')} className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-text-muted/70 text-text-main outline-none" />
            </div>
            <Link to="/checkout" className="p-2 rounded-full hover:bg-background-alt relative group transition-colors">
              <ShoppingBag className="text-text-main group-hover:text-primary transition-colors" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 size-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
            <button onClick={() => setIsMenuOpen(true)} className="p-2 rounded-full hover:bg-background-alt transition-colors">
              <Menu className="text-text-main" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        <motion.main 
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex-grow w-full"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-surface pt-16 pb-24 lg:pb-8 border-t border-border-light mt-auto transition-colors">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="size-6 text-primary">
                  <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z"></path>
                  </svg>
                </div>
                <h4 className="text-lg font-black tracking-tighter text-text-main">Lotfi<span className="text-primary">Nutrition</span></h4>
              </div>
              <p className="text-text-muted text-xs leading-relaxed max-w-xs">
                {t('footer.desc')}
              </p>
            </div>
            <div>
              <h5 className="font-bold text-text-main mb-4 text-sm">{t('footer.shop')}</h5>
              <ul className="space-y-2 text-xs text-text-muted">
                <li><Link to="/shop" className="hover:text-primary transition-colors">{t('footer.proteins')}</Link></li>
                <li><Link to="/shop" className="hover:text-primary transition-colors">{t('footer.preWorkouts')}</Link></li>
                <li><Link to="/shop" className="hover:text-primary transition-colors">{t('footer.vitamins')}</Link></li>
                <li><Link to="/shop" className="hover:text-primary transition-colors">{t('footer.weightGainers')}</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-text-main mb-4 text-sm">{t('footer.support')}</h5>
              <ul className="space-y-2 text-xs text-text-muted">
                <li><a href="#" className="hover:text-primary transition-colors">{t('footer.contactUs')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('footer.shippingPolicy')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('footer.returns')}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t('footer.faq')}</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-text-main mb-4 text-sm">{t('footer.contact')}</h5>
              <ul className="space-y-2 text-xs text-text-muted">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Médéa, Médéa
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" /> +213 670 73 87 85
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" /> info@lotfinutrition.dz
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border-light pt-8 text-center text-xs text-text-muted">
            <p>© 2024 Lotfi Nutrition. {t('footer.rights')}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a 
        href="https://wa.me/213670738785" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:shadow-xl z-50 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <MessageCircle className="w-6 h-6" />
      </motion.a>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border-light z-50 pb-safe transition-colors">
        <div className="flex justify-around items-center h-16">
            <Link to="/" className={cn("flex flex-col items-center justify-center w-full h-full transition-colors", location.pathname === '/' ? "text-primary" : "text-text-muted hover:text-primary")}>
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5">{t('nav.home')}</span>
          </Link>
          <Link to="/shop" className={cn("flex flex-col items-center justify-center w-full h-full transition-colors", location.pathname === '/shop' ? "text-primary" : "text-text-muted hover:text-primary")}>
            <Store className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5">{t('nav.shop')}</span>
          </Link>
          <div className="relative -top-5">
            <Link to="/checkout" className="flex items-center justify-center w-14 h-14 bg-text-main dark:bg-primary rounded-full shadow-lg shadow-text-main/40 dark:shadow-primary/40 text-white hover:scale-105 transition-transform">
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 size-4 bg-primary dark:bg-white dark:text-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
          <Link to="/favorites" className={cn("flex flex-col items-center justify-center w-full h-full transition-colors relative", location.pathname === '/favorites' ? "text-primary" : "text-text-muted hover:text-primary")}>
            <Heart className="w-5 h-5" />
            {favorites.length > 0 && (
              <span className="absolute top-2 right-4 size-2 bg-primary rounded-full"></span>
            )}
            <span className="text-[10px] font-medium mt-0.5">{t('nav.favorites')}</span>
          </Link>
          <Link to="/about" className={cn("flex flex-col items-center justify-center w-full h-full transition-colors", location.pathname === '/about' ? "text-primary" : "text-text-muted hover:text-primary")}>
            <Info className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5">{t('nav.about')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
