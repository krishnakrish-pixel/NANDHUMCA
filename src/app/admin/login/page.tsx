"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useShop } from '../../../context/ShopContext';

const AdminLoginPage = () => {
  const router = useRouter();
  const shop = useShop();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!shop) return null;
  const { admin, adminLogin } = shop;

  useEffect(() => {
    if (admin) {
      router.push('/admin/dashboard');
    }
  }, [admin, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate a small delay for UX
    await new Promise(resolve => setTimeout(resolve, 600));

    // Hardcoded admin credentials
    if (email === 'admin@powerhouse.com' && password === 'admin123') {
      adminLogin({ email, name: 'Administrator', role: 'admin' });
      router.push('/admin/dashboard');
    } else {
      setError('Invalid administrator credentials');
    }
    setLoading(false);
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-bg">
        <div className="admin-login-orb admin-login-orb-1"></div>
        <div className="admin-login-orb admin-login-orb-2"></div>
        <div className="admin-login-orb admin-login-orb-3"></div>
      </div>

      <div className="admin-login-card animate-fade-in">
        <div className="admin-login-header">
          <div className="admin-shield-icon">
            <Shield size={32} />
          </div>
          <h1>Admin Portal</h1>
          <p>Power House Platform Management</p>
        </div>

        {error && (
          <div className="admin-error-msg">
            <span>⚠</span> {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="admin-form-group">
            <label className="admin-form-label">Email Address</label>
            <input
              id="admin-email"
              type="email"
              className="admin-form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@powerhouse.com"
              required
            />
          </div>

          <div className="admin-form-group">
            <label className="admin-form-label">Password</label>
            <div className="admin-password-wrapper">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className="admin-form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
              />
              <button
                type="button"
                className="admin-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            id="admin-login-btn"
            type="submit"
            className="admin-login-btn"
            disabled={loading}
          >
            {loading ? (
              <span className="admin-spinner"></span>
            ) : (
              <>
                <Shield size={18} />
                Sign In to Dashboard
              </>
            )}
          </button>
        </form>

        <div className="admin-login-footer">
          <Link href="/home" className="admin-back-link">
            <ArrowLeft size={16} />
            Back to Store
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
