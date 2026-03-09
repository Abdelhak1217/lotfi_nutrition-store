import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, ShoppingCart, Star } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export const Home = () => {
  const trendingProducts = products.slice(0, 5);
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-10 py-6 md:py-10 space-y-12">
      {/* Hero Section */}
      <motion.div 
        variants={{
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
        }}
        className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-background-alt lg:min-h-[500px] grid lg:grid-cols-2 items-center"
      >
        <div className="p-8 md:p-12 lg:p-16 flex flex-col items-start gap-6 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
            <span className="size-1.5 bg-primary rounded-full"></span>
            Official Distributor in Algeria
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-text-main">
            {t('home.hero.title')} <br/>
            <span className="text-primary">{t('home.hero.titleHighlight')}</span>
          </h2>
          <p className="text-text-muted text-lg max-w-md">
            {t('home.hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
            <Link to="/shop" className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-2 hover:scale-105 active:scale-95">
              {t('home.hero.cta1')}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/shop" className="bg-surface hover:bg-surface-hover text-text-main font-bold py-3 px-8 rounded-xl border border-border-light transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95">
              {t('home.hero.cta2')}
            </Link>
          </div>
        </div>
        <div className="relative h-64 lg:h-[450px] w-full flex items-center justify-center p-8">
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl"
          >
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXDISL3jN41msc8OFIig6TWJ2A0Zwp5SiTKft8CS5dyGYLbCjCv3U270X4dq89gUQl2hAoAhAJclZCbqtZMytzXwLkRF9Q9IpBbVBsGr2hnDeifOghTjU1dg1q_xKpR138Pplk3V9IC2dqXr3w2_wUR5knPayPhj5Jr7w78UUvzMvp1gZe0TbDijDSbO03xMuE_d4H7hShl-I3zHHnyHvfcwbpz0oggNKeXN1FdFUEhTsMs2lu2r_5I8j4D92Q-qu2hsc4R01jVSI" alt="Supplements display" className="object-cover h-full w-full" />
          </motion.div>
        </div>
      </motion.div>

      {/* Categories */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{t('home.categories.title')}</h3>
          <Link to="/shop" className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
            {t('home.trending.viewAll')} <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Proteins', desc: 'Muscle Building', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEJRGahJkFoQwszEbEiGdJQhgERtGWtTIKJL0FWEyxJrQjIdVNj5pvVfhoskTaBiZiIBkhj5JsMMnQ-6yJnTKTcngQdx4tAG5nzO79HXgVIRXQX5zMM_8rdtijWiSJKyT1hi9rStuIRFjJvJZTfuUa7UOz3dICGMRmXQR6nxIHJVQnaDl_UMrqjMrz2GOL9_X6sncyIB-ZJqcieHPGFgblZWm7yOKkE5feXhvvKOQtrKktgSIS3JT3vl1g_zxhTnb94q_zscjRr4g' },
            { name: 'Creatine', desc: 'Strength', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJxBUREZ2EvMtzo45cmD2BgAw4mpcSi1GtnP1Fo6UsJ4duP6vUxYzDb3bcG6rzuMXedrtwAJW_fA5Xt8PvQpfESVZ4-pzjB38o6g1tMo0VCfdbSh5QzYu9z71LkGjJ-5sQGPL0UchiTcDgBJRSIFRuBdumUzEyzLP-WY4lTT88J85bcezaWQ4VkU0J4b6mQc_nkki8TiW8ue99h4Wlz7u9mInKIFCxA7JdpTfAaDqcYRM1mzCWNNSX3Ny9o6W-QpgMWAduuT9oAHk' },
            { name: 'Vitamins', desc: 'Daily Health', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZdi7-2E6Hw2xsNpOicmVTCNgAyQi5w0nZYTuMg_YhaJ0yRf6vNPpC2rHYjpMRULareeom_jg97WHu0Sm9Wtw9FtwqKmwCHLSb7Jcy8Oqd9TMG6s6Nnl2v00cfm8i_WOwbCeVggSKi2S5i8oEMcAujPEfKkGVAnuZZGNVJXNKrKvc4N4bzIuPgP0SogmK4gf_jUE1KvFkL7zMPJcYofifIXFhdw39OMis3yaeg8TQvfYz2ycwT4Em4iapvJYjvJP5sMEf766FpPpg' },
            { name: 'Accessories', desc: 'Gym Gear', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2k7PkrNm7Ww1SYyAwceXWEJ0F5lH4j6qoociDuK7kcM3BTS_NBHuV5A_ssdPcBrXnl2UxizDARtNULuzANACSV4MlH9OMfzhPEq1dOit-PiadFzNRprJ5ku0lTC3cp7m0OEI0yCPp5ZmcnfDZIueVxZBsY7LWXQumJ9l_hEMx_yYpk_E1-GJPUyA8aOBNZ98fNTQ4E1oGi_V3tkXCa8vLJpdlP78PJLLx99IqITUJ1irID2sbnQNXv8ieJhJM-jlLOylHaRPcAtY' }
          ].map((cat, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Link to={`/shop?category=${cat.name}`} className="group relative flex flex-col items-center p-6 bg-background-alt rounded-2xl hover:bg-surface hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-black/50 transition-all border border-transparent hover:border-border-light">
                <div className="w-24 h-24 mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover drop-shadow-md rounded-2xl" />
                </div>
                <h4 className="text-lg font-bold text-text-main">{cat.name}</h4>
                <p className="text-[10px] text-text-muted mt-1 uppercase font-bold tracking-wide">{cat.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Trending Now */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{t('home.trending.title')}</h3>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {trendingProducts.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Newsletter */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-[#181210] rounded-2xl md:rounded-3xl p-8 md:p-12 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ff5724 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left max-w-lg">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Join Lotfi Community</h3>
            <p className="text-text-muted/70 text-sm">Get exclusive deals, nutrition tips, and 10% off your first order.</p>
          </div>
          <div className="w-full md:w-auto flex-1 max-w-md">
            <div className="flex flex-col sm:flex-row gap-2">
              <input type="email" placeholder="Enter your email" className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-text-muted/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm transition-all" />
              <button className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-xl transition-colors whitespace-nowrap text-sm hover:scale-105 active:scale-95">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
