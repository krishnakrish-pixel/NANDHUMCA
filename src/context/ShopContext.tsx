"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import productData from "../data/products.json";

interface ShopContextType {
  products: any[];
  cart: any[];
  addToCart: (product: any) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  orders: any[];
  placeOrder: (billingDetails: any) => any;
  user: any;
  login: (userData: any) => void;
  logout: () => void;
  admin: any;
  adminLogin: (adminData: any) => void;
  adminLogout: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("powerhouse_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("powerhouse_orders");
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("powerhouse_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [admin, setAdmin] = useState(() => {
    const saved = localStorage.getItem("powerhouse_admin");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem("powerhouse_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("powerhouse_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("powerhouse_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("powerhouse_admin", JSON.stringify(admin));
  }, [admin]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const placeOrder = (billingDetails) => {
    const newOrder = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: cart,
      total: getCartTotal(),
      status: "Processing",
      billingDetails
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const adminLogin = (adminData) => {
    setAdmin(adminData);
  };

  const adminLogout = () => {
    setAdmin(null);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <ShopContext.Provider value={{
      products: productData,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      orders,
      placeOrder,
      user,
      login,
      logout,
      admin,
      adminLogin,
      adminLogout
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
