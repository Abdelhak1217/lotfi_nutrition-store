import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Award, Users, MapPin, Phone, Instagram, Map } from 'lucide-react';

export const About = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div 
        variants={{
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0, transition: { duration: 0.4 } }
        }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-text-main mb-6">
          About <span className="text-primary">Lotfi Nutrition</span>
        </h1>
        <p className="text-lg text-text-muted leading-relaxed">
          We are Algeria's premier destination for authentic, high-quality sports nutrition. 
          Our mission is to empower athletes and fitness enthusiasts with the best supplements 
          to achieve their goals.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <motion.div 
          variants={{
            initial: { opacity: 0, x: -20 },
            animate: { opacity: 1, x: 0, transition: { duration: 0.4, delay: 0.2 } }
          }}
          className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl"
        >
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop" 
            alt="Gym" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-8">
            <h3 className="text-white text-2xl font-bold">Fueling Champions Since 2020</h3>
          </div>
        </motion.div>

        <motion.div 
          variants={{
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0, transition: { duration: 0.4, delay: 0.3 } }
          }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold text-text-main">Why Choose Us?</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-text-main">100% Authentic</h4>
                <p className="text-text-muted text-sm">We source directly from official manufacturers. No fakes, guaranteed.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-text-main">Fast Delivery</h4>
                <p className="text-text-muted text-sm">Delivery across all 58 Wilayas. Get your supplements when you need them.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-text-main">Premium Quality</h4>
                <p className="text-text-muted text-sm">We only stock the best brands with proven results and clean ingredients.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-text-main">Expert Advice</h4>
                <p className="text-text-muted text-sm">Our team of fitness experts is ready to help you choose the right products.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Visit Us Section */}
      <motion.div 
        variants={{
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.4 } }
        }}
        className="mt-20 border-t border-border-light pt-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-text-main mb-4">Visit Us</h2>
              <p className="text-text-muted text-lg">
                Stop by our store for a consultation or pick up your order directly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {/* Address */}
              <div className="flex items-center gap-4 p-4 bg-surface rounded-2xl border border-border-light shadow-sm">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-muted/70 uppercase tracking-wider mb-1">Address</h4>
                  <p className="text-text-main font-semibold">Médéa, Médéa</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 p-4 bg-surface rounded-2xl border border-border-light shadow-sm">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-muted/70 uppercase tracking-wider mb-1">Phone</h4>
                  <p className="text-text-main font-semibold">0670-73-87-85<br/>0555-67-81-55</p>
                </div>
              </div>

              {/* Instagram */}
              <a 
                href="https://www.instagram.com/lotfi_nutrition/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-surface rounded-2xl border border-border-light shadow-sm hover:border-primary/30 hover:shadow-md transition-all group sm:col-span-2 lg:col-span-1"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-text-muted/70 uppercase tracking-wider mb-1">Instagram</h4>
                  <p className="text-text-main font-semibold">@lotfi_nutrition</p>
                </div>
              </a>
            </div>
          </div>

          {/* Map Image */}
          <div className="relative h-[400px] lg:h-full min-h-[400px] rounded-3xl overflow-hidden shadow-lg border border-border-light group">
            <iframe 
              src="https://maps.google.com/maps?q=Lotfi%20Nutrition,%20Medea,%20Algeria&t=m&z=16&ie=UTF8&iwloc=&output=embed" 
              title="Store Location"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
            
            {/* Open in Maps Button */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <a 
                href="https://maps.app.goo.gl/BoAdnoYweQKWVnU37"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-surface text-text-main px-6 py-3 rounded-full font-bold shadow-xl flex items-center gap-2 hover:scale-105 active:scale-95 transition-all pointer-events-auto"
              >
                <Map className="w-5 h-5 text-primary" />
                Open in Maps
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
