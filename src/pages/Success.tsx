import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, Package, MapPin, Share2, ArrowRight, Copy, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Success = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [orderData, setOrderData] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const data = sessionStorage.getItem('lastOrder');
    if (data) {
      try {
        setOrderData(JSON.parse(data));
      } catch (e) {
        console.error("Error parsing order data", e);
        navigate('/');
        return;
      }
      
      // Trigger confetti
      try {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function() {
          const timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          const particleCount = 50 * (timeLeft / duration);
          const fireConfetti = typeof confetti === 'function' ? confetti : (confetti as any).default;
          if (fireConfetti) {
            fireConfetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            fireConfetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
          }
        }, 250);
      } catch (e) {
        console.error("Confetti error", e);
      }
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!orderData) return null;

  const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const handleCopy = () => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const shareData = {
      title: 'My Lotfi Nutrition Order',
      text: `I just placed an order on Lotfi Nutrition! Order ID: ${orderId}`,
      url: window.location.origin,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="flex-grow w-full max-w-3xl mx-auto px-4 py-12 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[70vh]">
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-8 shadow-inner"
      >
        <CheckCircle2 className="w-12 h-12 text-green-500 dark:text-green-400" />
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-black tracking-tight text-text-main mb-4">{t('success.title')}</h1>
        <p className="text-text-muted text-lg max-w-md mx-auto">
          {t('success.thankYou')}, <span className="font-bold text-text-main">{orderData?.customer?.firstName || 'Customer'}</span>. {t('success.message')}
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="w-full bg-surface rounded-3xl shadow-xl shadow-black/5 border border-border-light overflow-hidden mb-8"
      >
        <div className="bg-background-alt p-6 sm:p-8 border-b border-border-light flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-text-muted font-medium mb-1">{t('success.orderNumber')}</p>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-text-main font-mono">{orderId}</span>
              <button onClick={handleCopy} className="p-1.5 rounded-md hover:bg-surface-hover text-text-muted/70 hover:text-text-muted transition-colors">
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-sm text-text-muted font-medium mb-1">{t('success.date')}</p>
            <span className="text-base font-bold text-text-main">{date}</span>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-text-main flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" /> {t('checkout.deliveryDetails')}
            </h3>
            <div className="bg-background-alt rounded-2xl p-5 border border-border-light">
              <p className="font-bold text-text-main mb-1">{orderData?.customer?.firstName} {orderData?.customer?.lastName}</p>
              <p className="text-text-muted text-sm mb-1">{orderData?.customer?.address}</p>
              <p className="text-text-muted text-sm mb-3">{orderData?.customer?.commune}, Wilaya {orderData?.customer?.wilaya}</p>
              <p className="text-text-main font-medium text-sm flex items-center gap-2">
                <span className="text-text-muted/70">📞</span> {orderData?.customer?.phone}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold text-text-main flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" /> {t('checkout.orderSummary')}
            </h3>
            <div className="bg-background-alt rounded-2xl p-5 border border-border-light space-y-3">
              <div className="flex justify-between text-sm text-text-muted">
                <span>{t('checkout.subtotal')} ({orderData?.items?.length || 0} items)</span>
                <span className="font-medium text-text-main">{orderData?.subtotal?.toLocaleString() || 0} DA</span>
              </div>
              <div className="flex justify-between text-sm text-text-muted">
                <span>{t('checkout.delivery')}</span>
                <span className="font-medium text-text-main">{orderData?.deliveryFee?.toLocaleString() || 0} DA</span>
              </div>
              <div className="pt-3 border-t border-border-medium flex justify-between items-center">
                <span className="font-bold text-text-main">{t('checkout.total')}</span>
                <span className="text-xl font-black text-primary">{orderData?.total?.toLocaleString() || 0} DA</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 w-full justify-center"
      >
        <Link to="/shop" className="bg-text-main hover:bg-text-main/90 text-background-light font-bold py-4 px-8 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 hover:scale-105 active:scale-95">
          {t('success.continueShopping')} <ArrowRight className="w-5 h-5" />
        </Link>
        <button onClick={handleShare} className="bg-surface hover:bg-surface-hover text-text-main font-bold py-4 px-8 rounded-xl border-2 border-border-medium transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95">
          <Share2 className="w-5 h-5 text-primary" /> {t('success.shareOrder')}
        </button>
      </motion.div>
    </div>
  );
};
