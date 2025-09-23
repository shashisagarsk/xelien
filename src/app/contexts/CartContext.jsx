
"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Load persisted state
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("xelien_cart_v1");
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch (e) {}
    try {
      const savedWishlist = localStorage.getItem("xelien_wishlist_v1");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch (e) {}
  }, []);

  // Persist on change
  useEffect(() => {
    try { localStorage.setItem("xelien_cart_v1", JSON.stringify(cart)); } catch(e) {}
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem("xelien_wishlist_v1", JSON.stringify(wishlist)); } catch(e) {}
  }, [wishlist]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, quantity: (i.quantity || 1) + 1 } : i);
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => setCart(prev => prev.filter(i => i.id !== productId));
  const updateQuantity = (productId, newQuantity) => {
    setCart(prev => {
      if (newQuantity <= 0) return prev.filter(i => i.id !== productId);
      return prev.map(i => i.id === productId ? { ...i, quantity: newQuantity } : i);
    });
  };
  const clearCart = () => setCart([]);

  const addToWishlist = (product) => {
    setWishlist(prev => (prev.find(i => i.id === product.id) ? prev : [...prev, product]));
  };
  const removeFromWishlist = (productId) => setWishlist(prev => prev.filter(i => i.id !== productId));

  const getTotalItems = () => cart.reduce((s, i) => s + (i.quantity || 0), 0);
  const getTotalPrice = () => cart.reduce((s, i) => s + ((i.price || 0) * (i.quantity || 0)), 0);

  return (
    <CartContext.Provider value={{
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      getTotalItems,
      getTotalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
};
