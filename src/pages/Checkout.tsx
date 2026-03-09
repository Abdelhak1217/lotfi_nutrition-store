import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Truck, MapPin, Building, Info, ArrowRight, Lock, ShieldCheck, Clock, ShoppingCart, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { products } from '../data/products';
import { cn } from '../utils/cn';

const wilayas = [
  { id: '01', name: '01 - Adrar', fee: 800 },
  { id: '02', name: '02 - Chlef', fee: 600 },
  { id: '03', name: '03 - Laghouat', fee: 600 },
  { id: '04', name: '04 - Oum El Bouaghi', fee: 600 },
  { id: '05', name: '05 - Batna', fee: 600 },
  { id: '06', name: '06 - Béjaïa', fee: 600 },
  { id: '07', name: '07 - Biskra', fee: 600 },
  { id: '08', name: '08 - Béchar', fee: 800 },
  { id: '09', name: '09 - Blida', fee: 400 },
  { id: '10', name: '10 - Bouira', fee: 600 },
  { id: '11', name: '11 - Tamanrasset', fee: 1000 },
  { id: '12', name: '12 - Tébessa', fee: 600 },
  { id: '13', name: '13 - Tlemcen', fee: 600 },
  { id: '14', name: '14 - Tiaret', fee: 600 },
  { id: '15', name: '15 - Tizi Ouzou', fee: 600 },
  { id: '16', name: '16 - Alger', fee: 400 },
  { id: '17', name: '17 - Djelfa', fee: 600 },
  { id: '18', name: '18 - Jijel', fee: 600 },
  { id: '19', name: '19 - Sétif', fee: 600 },
  { id: '20', name: '20 - Saïda', fee: 600 },
  { id: '21', name: '21 - Skikda', fee: 600 },
  { id: '22', name: '22 - Sidi Bel Abbès', fee: 600 },
  { id: '23', name: '23 - Annaba', fee: 600 },
  { id: '24', name: '24 - Guelma', fee: 600 },
  { id: '25', name: '25 - Constantine', fee: 600 },
  { id: '26', name: '26 - Médéa', fee: 600 },
  { id: '27', name: '27 - Mostaganem', fee: 600 },
  { id: '28', name: '28 - M\'sila', fee: 600 },
  { id: '29', name: '29 - Mascara', fee: 600 },
  { id: '30', name: '30 - Ouargla', fee: 800 },
  { id: '31', name: '31 - Oran', fee: 600 },
  { id: '32', name: '32 - El Bayadh', fee: 600 },
  { id: '33', name: '33 - Illizi', fee: 1000 },
  { id: '34', name: '34 - Bordj Bou Arréridj', fee: 600 },
  { id: '35', name: '35 - Boumerdès', fee: 400 },
  { id: '36', name: '36 - El Tarf', fee: 600 },
  { id: '37', name: '37 - Tindouf', fee: 1000 },
  { id: '38', name: '38 - Tissemsilt', fee: 600 },
  { id: '39', name: '39 - El Oued', fee: 800 },
  { id: '40', name: '40 - Khenchela', fee: 600 },
  { id: '41', name: '41 - Souk Ahras', fee: 600 },
  { id: '42', name: '42 - Tipaza', fee: 400 },
  { id: '43', name: '43 - Mila', fee: 600 },
  { id: '44', name: '44 - Aïn Defla', fee: 600 },
  { id: '45', name: '45 - Naâma', fee: 600 },
  { id: '46', name: '46 - Aïn Témouchent', fee: 600 },
  { id: '47', name: '47 - Ghardaïa', fee: 800 },
  { id: '48', name: '48 - Relizane', fee: 600 },
  { id: '49', name: '49 - Timimoun', fee: 800 },
  { id: '50', name: '50 - Bordj Badji Mokhtar', fee: 1000 },
  { id: '51', name: '51 - Ouled Djellal', fee: 800 },
  { id: '52', name: '52 - Béni Abbès', fee: 800 },
  { id: '53', name: '53 - In Salah', fee: 1000 },
  { id: '54', name: '54 - In Guezzam', fee: 1000 },
  { id: '55', name: '55 - Touggourt', fee: 800 },
  { id: '56', name: '56 - Djanet', fee: 1000 },
  { id: '57', name: '57 - El M\'Ghair', fee: 800 },
  { id: '58', name: '58 - El Meniaa', fee: 800 },
];

export const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart, updateQuantity, removeFromCart, updateItemOption } = useCart();
  const { t } = useLanguage();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    wilaya: '',
    commune: '',
    address: '',
    deliveryType: 'home',
    notes: '',
    promoCode: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedWilaya = wilayas.find(w => w.id === formData.wilaya);
  const deliveryFee = selectedWilaya ? selectedWilaya.fee : 0;
  const total = cartTotal + deliveryFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      // Store order details in session storage for success page
      sessionStorage.setItem('lastOrder', JSON.stringify({
        customer: formData,
        items: cart,
        subtotal: cartTotal,
        deliveryFee,
        total
      }));
      clearCart();
      navigate('/success');
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <ShoppingCart className="w-20 h-20 text-text-muted/30 mb-6" />
        <h2 className="text-2xl font-bold text-text-main mb-2">{t('cart.empty')}</h2>
        <p className="text-text-muted mb-8">{t('cart.emptyDesc')}</p>
        <button 
          onClick={() => navigate('/shop')}
          className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-primary/30"
        >
          {t('cart.startShopping')}
        </button>
      </div>
    );
  }

  return (
    <div className="flex-grow w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Form */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-text-main mb-2">{t('checkout.title')}</h1>
            <p className="text-text-muted">{t('checkout.subtitle')}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Details */}
            <motion.section 
              variants={{
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0, transition: { duration: 0.4 } }
              }}
              className="bg-surface rounded-2xl p-6 shadow-sm border border-border-light"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-8 rounded-full bg-surface-hover flex items-center justify-center text-text-muted">
                  <User className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-bold text-text-main">{t('checkout.personalDetails')}</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-text-main">{t('checkout.firstName')}</label>
                  <input 
                    required
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    type="text" 
                    placeholder="Enter your first name" 
                    className="w-full h-12 px-4 rounded-xl border-border-medium bg-background-alt text-text-main focus:border-primary focus:ring-primary/20 placeholder:text-text-muted/70 text-sm transition-all outline-none" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-text-main">{t('checkout.lastName')}</label>
                  <input 
                    required
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    type="text" 
                    placeholder="Enter your last name" 
                    className="w-full h-12 px-4 rounded-xl border-border-medium bg-background-alt text-text-main focus:border-primary focus:ring-primary/20 placeholder:text-text-muted/70 text-sm transition-all outline-none" 
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-sm font-semibold text-text-main">{t('checkout.phone')}</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="text-text-muted text-sm font-medium">+213</span>
                    </div>
                    <input 
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      type="tel" 
                      placeholder="5 XX XX XX XX" 
                      className="w-full h-12 pl-14 pr-4 rounded-xl border-border-medium bg-background-alt text-text-main focus:border-primary focus:ring-primary/20 placeholder:text-text-muted/70 text-sm transition-all outline-none" 
                    />
                  </div>
                  <p className="text-xs text-text-muted/70 mt-1">We'll call this number to confirm delivery.</p>
                </div>
              </div>
            </motion.section>

            {/* Shipping Address */}
            <motion.section 
              variants={{
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.1 } }
              }}
              className="bg-surface rounded-2xl p-6 shadow-sm border border-border-light"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-8 rounded-full bg-surface-hover flex items-center justify-center text-text-muted">
                  <Truck className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-bold text-text-main">{t('checkout.deliveryAddress')}</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-text-main">{t('checkout.wilaya')}</label>
                  <select 
                    required
                    name="wilaya"
                    value={formData.wilaya}
                    onChange={handleInputChange}
                    className="w-full h-12 px-4 rounded-xl border-border-medium bg-background-alt text-text-main focus:border-primary focus:ring-primary/20 text-sm cursor-pointer transition-all outline-none"
                  >
                    <option value="" disabled>Select Wilaya</option>
                    {wilayas.map(w => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-text-main">{t('checkout.commune')}</label>
                  <input 
                    required
                    name="commune"
                    value={formData.commune}
                    onChange={handleInputChange}
                    type="text" 
                    placeholder="Enter Commune" 
                    className="w-full h-12 px-4 rounded-xl border-border-medium bg-background-alt text-text-main focus:border-primary focus:ring-primary/20 placeholder:text-text-muted/70 text-sm transition-all outline-none" 
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-sm font-semibold text-text-main">{t('checkout.address')}</label>
                  <input 
                    required
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    type="text" 
                    placeholder="House number, Street name" 
                    className="w-full h-12 px-4 rounded-xl border-border-medium bg-background-alt text-text-main focus:border-primary focus:ring-primary/20 placeholder:text-text-muted/70 text-sm transition-all outline-none" 
                  />
                </div>
              </div>

              {/* Delivery Method Toggle */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-text-main">{t('checkout.deliveryType')}</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="cursor-pointer relative">
                    <input 
                      type="radio" 
                      name="deliveryType" 
                      value="home"
                      checked={formData.deliveryType === 'home'}
                      onChange={handleInputChange}
                      className="peer sr-only" 
                    />
                    <div className="p-4 rounded-xl border border-border-medium bg-background-alt peer-checked:bg-primary/5 peer-checked:border-primary transition-all hover:bg-surface-hover flex flex-col items-center gap-2 text-center h-full">
                      <MapPin className={cn("w-5 h-5", formData.deliveryType === 'home' ? "text-primary" : "text-text-muted/70")} />
                      <span className={cn("text-sm font-medium", formData.deliveryType === 'home' ? "text-primary" : "text-text-main")}>{t('checkout.homeDelivery')}</span>
                    </div>
                  </label>
                  <label className="cursor-pointer relative">
                    <input 
                      type="radio" 
                      name="deliveryType" 
                      value="office"
                      checked={formData.deliveryType === 'office'}
                      onChange={handleInputChange}
                      className="peer sr-only" 
                    />
                    <div className="p-4 rounded-xl border border-border-medium bg-background-alt peer-checked:bg-primary/5 peer-checked:border-primary transition-all hover:bg-surface-hover flex flex-col items-center gap-2 text-center h-full">
                      <Building className={cn("w-5 h-5", formData.deliveryType === 'office' ? "text-primary" : "text-text-muted/70")} />
                      <span className={cn("text-sm font-medium", formData.deliveryType === 'office' ? "text-primary" : "text-text-main")}>{t('checkout.officeDelivery')}</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Notes */}
              <div className="mt-6 space-y-1.5">
                <label className="text-sm font-semibold text-text-main">{t('checkout.notes')}</label>
                <textarea 
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="E.g. Call before arrival, leave at reception..." 
                  className="w-full p-4 rounded-xl border-border-medium bg-background-alt text-text-main focus:border-primary focus:ring-primary/20 placeholder:text-text-muted/70 text-sm transition-all h-24 resize-none outline-none"
                ></textarea>
              </div>
            </motion.section>
            
            <button type="submit" id="submit-btn" className="hidden">Submit</button>
          </form>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 xl:col-span-4 mt-8 lg:mt-0">
          <motion.div 
            variants={{
              initial: { opacity: 0, x: 20 },
              animate: { opacity: 1, x: 0, transition: { duration: 0.4, delay: 0.2 } }
            }}
            className="lg:sticky lg:top-24 space-y-6"
          >
            <div className="bg-surface rounded-2xl shadow-lg border border-border-light overflow-hidden">
              <div className="p-6 bg-slate-900 dark:bg-slate-800 text-white">
                <h2 className="text-xl font-bold">{t('checkout.orderSummary')}</h2>
                <p className="text-slate-400 text-sm mt-1">{cart.length} items in cart</p>
              </div>
              
              <div className="p-6 space-y-6 border-b border-border-light max-h-[400px] overflow-y-auto">
                {cart.map((item) => {
                  const productDetails = products.find(p => p.id === item.productId);
                  const availableFlavors = productDetails?.flavors || [item.flavor];
                  const availableSizes = productDetails?.sizes || [item.size];

                  return (
                    <div key={item.id} className="flex gap-4">
                      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-surface-hover border border-border-medium relative group">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-300 rounded-lg" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div>
                          <div className="flex justify-between text-base font-medium text-text-main">
                            <h3 className="line-clamp-2">{item.name}</h3>
                            <p className="ml-4 whitespace-nowrap">{item.price.toLocaleString()} DA</p>
                          </div>
                          
                          <div className="mt-2 flex flex-wrap gap-2">
                            {/* Flavor Dropdown */}
                            <div className="relative">
                              <select 
                                value={item.flavor}
                                onChange={(e) => updateItemOption(item.id, 'flavor', e.target.value)}
                                className="appearance-none bg-background-alt border border-border-medium text-text-muted text-xs rounded-md pl-2 pr-6 py-1 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 cursor-pointer"
                              >
                                {availableFlavors.map(flavor => (
                                  <option key={flavor} value={flavor}>{flavor}</option>
                                ))}
                              </select>
                              <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-text-muted/70 pointer-events-none" />
                            </div>

                            {/* Size Dropdown */}
                            <div className="relative">
                              <select 
                                value={item.size}
                                onChange={(e) => updateItemOption(item.id, 'size', e.target.value)}
                                className="appearance-none bg-background-alt border border-border-medium text-text-muted text-xs rounded-md pl-2 pr-6 py-1 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 cursor-pointer"
                              >
                                {availableSizes.map(size => (
                                  <option key={size} value={size}>{size}</option>
                                ))}
                              </select>
                              <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-text-muted/70 pointer-events-none" />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-1 items-end justify-between text-sm mt-3">
                          <div className="flex items-center border border-border-medium rounded-lg bg-surface">
                            <button 
                              onClick={() => item.quantity > 1 && updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-primary hover:bg-background-alt transition-colors rounded-l-lg disabled:opacity-50 disabled:hover:text-text-muted disabled:hover:bg-transparent disabled:cursor-not-allowed"
                            >
                              -
                            </button>
                            <span className="w-8 text-center font-medium text-text-main">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-primary hover:bg-background-alt transition-colors rounded-r-lg"
                            >
                              +
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-600 font-medium flex items-center gap-1 transition-colors"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                            <span className="hidden sm:inline">Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="px-6 py-4 bg-background-alt border-b border-border-light">
                <label className="text-xs font-bold uppercase tracking-wider text-text-muted mb-2 block">{t('checkout.promoCode')}</label>
                <div className="flex gap-2">
                  <input 
                    name="promoCode"
                    value={formData.promoCode}
                    onChange={handleInputChange}
                    type="text" 
                    placeholder="LOTFI10" 
                    className="flex-1 rounded-lg border-border-medium text-sm focus:border-primary focus:ring-primary/20 bg-surface outline-none px-3 text-text-main" 
                  />
                  <button className="px-4 py-2 bg-slate-900 dark:bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors">{t('checkout.apply')}</button>
                </div>
              </div>

              <div className="p-6 bg-surface space-y-4">
                <div className="flex justify-between text-sm font-medium text-text-muted">
                  <p>{t('checkout.subtotal')}</p>
                  <p>{cartTotal.toLocaleString()} DA</p>
                </div>
                <div className="flex justify-between text-sm font-medium text-text-muted">
                  <div className="flex items-center gap-1">
                    <p>{t('checkout.delivery')}</p>
                    <div className="group relative flex items-center justify-center">
                      <Info className="w-4 h-4 text-text-muted/70 cursor-help" />
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 bg-slate-800 text-white text-xs p-2 rounded hidden group-hover:block text-center z-10">
                        Based on Wilaya
                      </div>
                    </div>
                  </div>
                  <p>{deliveryFee === 0 ? 'Calculated at next step' : `${deliveryFee.toLocaleString()} DA`}</p>
                </div>
                
                <div className="border-t border-border-light pt-4 flex justify-between items-center">
                  <p className="text-lg font-bold text-text-main">{t('checkout.total')}</p>
                  <div className="text-right">
                    <p className="text-2xl font-black text-primary">{total.toLocaleString()} DA</p>
                    <p className="text-xs text-text-muted/70">Including taxes</p>
                  </div>
                </div>

                <button 
                  onClick={() => document.getElementById('submit-btn')?.click()}
                  disabled={isSubmitting || !formData.wilaya}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed text-lg hover:scale-[1.02] active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      {t('checkout.placeOrder')}
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
                
                <div className="flex items-center justify-center gap-2 text-text-muted/70 text-xs mt-4">
                  <Lock className="w-4 h-4" />
                  <span>Secure Checkout & Payment on Delivery</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface p-4 rounded-xl border border-border-light flex flex-col items-center text-center gap-2">
                <ShieldCheck className="w-8 h-8 text-primary" />
                <span className="text-xs font-semibold text-text-main">Authentic Products</span>
              </div>
              <div className="bg-surface p-4 rounded-xl border border-border-light flex flex-col items-center text-center gap-2">
                <Clock className="w-8 h-8 text-primary" />
                <span className="text-xs font-semibold text-text-main">Fast Delivery (48h)</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
