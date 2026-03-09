import React, { createContext, useContext, useState, ReactNode } from 'react';
import { products } from '../data/products';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  flavor: string;
  size: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateItemOption: (id: string, optionType: 'flavor' | 'size', value: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: Omit<CartItem, 'id'>) => {
    setCart((prev) => {
      const existingItem = prev.find(
        (i) => i.productId === item.productId && i.flavor === item.flavor && i.size === item.size
      );
      if (existingItem) {
        return prev.map((i) =>
          i.id === existingItem.id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prev, { ...item, id: Math.random().toString(36).substr(2, 9) }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
  };

  const updateItemOption = (id: string, optionType: 'flavor' | 'size', value: string) => {
    setCart((prev) => prev.map((item) => {
      if (item.id === id) {
        const updatedItem = { ...item, [optionType]: value };
        
        // Update price if size changes
        if (optionType === 'size') {
          const product = products.find(p => p.id === item.productId);
          if (product && product.sizePrices && product.sizePrices[value]) {
            updatedItem.price = product.sizePrices[value];
          } else if (product) {
            updatedItem.price = product.price; // fallback to base price
          }
        }
        
        return updatedItem;
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, updateItemOption, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
