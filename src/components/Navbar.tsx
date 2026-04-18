"use client";

import React from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu, Search, User } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Navbar = () => {
  const shop = useShop();
  if (!shop) return null;
  const { cart, user, logout } = shop;
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link href="/home" className="logo">
          Power House
        </Link>

        <div className="nav-links">
          <Link href="/category/male" className="nav-link">Men</Link>
          <Link href="/category/female" className="nav-link">Women</Link>
        </div>

        <div className="nav-actions">
          <Link href="/admin/login" className="nav-link" style={{ fontWeight: 600, color: 'var(--accent)' }}>Admin</Link>
          <button className="nav-link" aria-label="Search">
            <Search size={20} />
          </button>
          
          {user ? (
            <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
              <Link href="/orders" className="nav-link">Orders</Link>
              <button onClick={logout} className="nav-link" style={{fontSize: '0.9rem', cursor: 'pointer', background: 'none', border: 'none', color: 'inherit'}}>Logout ({user.name})</button>
            </div>
          ) : (
            <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
              <Link href="/login" className="nav-link" aria-label="Login">
                Login
              </Link>
              <Link href="/signup" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem', borderRadius: 'var(--radius-md)', color: 'white', textDecoration: 'none' }}>
                Sign Up
              </Link>
            </div>
          )}

          <Link href="/cart" className="nav-link cart-icon" aria-label="Shopping Cart">
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </Link>
          
          <button className="nav-link mobile-menu-btn" style={{display: 'none'}}>
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

