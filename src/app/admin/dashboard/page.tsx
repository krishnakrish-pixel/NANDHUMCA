"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useShop } from '../../../context/ShopContext';
import {
  Users, AlertTriangle, ShieldCheck, Package,
  TrendingUp, UserCheck, UserX, Clock,
  ChevronRight, Activity, Shield, LogOut,
  LayoutDashboard, UserCog, Scale, Home
} from 'lucide-react';

const AdminDashboardPage = () => {
  const shop = useShop();
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);
  const [disputes, setDisputes] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  if (!shop) return null;
  const { admin, adminLogout } = shop;

  useEffect(() => {
    if (!admin) {
      router.push('/admin/login');
      return;
    }
    fetchData();
  }, [admin, router]);

  const fetchData = async () => {
    try {
      const [usersRes, disputesRes, ordersRes] = await Promise.all([
        fetch('http://localhost:5000/users'),
        fetch('http://localhost:5000/disputes'),
        fetch('http://localhost:5000/orders')
      ]);
      const usersData = await usersRes.json();
      const disputesData = await disputesRes.json();
      const ordersData = await ordersRes.json();
      setUsers(usersData);
      setDisputes(disputesData);
      setOrders(ordersData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    adminLogout();
    router.push('/admin/login');
  };

  const pendingUsers = users.filter(u => u.status === 'pending');
  const verifiedUsers = users.filter(u => u.status === 'verified');
  const openDisputes = disputes.filter(d => d.status === 'open');
  const resolvedDisputes = disputes.filter(d => d.status === 'resolved');

  const stats = [
    {
      label: 'Total Users',
      value: users.length,
      icon: <Users size={24} />,
      color: '#6366f1',
      bgColor: 'rgba(99, 102, 241, 0.12)',
      link: '/admin/users'
    },
    {
      label: 'Pending Verification',
      value: pendingUsers.length,
      icon: <Clock size={24} />,
      color: '#f59e0b',
      bgColor: 'rgba(245, 158, 11, 0.12)',
      link: '/admin/users'
    },
    {
      label: 'Open Disputes',
      value: openDisputes.length,
      icon: <AlertTriangle size={24} />,
      color: '#ef4444',
      bgColor: 'rgba(239, 68, 68, 0.12)',
      link: '/admin/disputes'
    },
    {
      label: 'Total Orders',
      value: orders.length,
      icon: <Package size={24} />,
      color: '#10b981',
      bgColor: 'rgba(16, 185, 129, 0.12)',
      link: null
    },
  ];

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-spinner-lg"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <Shield size={28} />
          <div>
            <h2>Power House</h2>
            <span>Admin Panel</span>
          </div>
        </div>

        <nav className="admin-sidebar-nav">
          <Link href="/admin/dashboard" className="admin-nav-item active">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link href="/admin/users" className="admin-nav-item">
            <UserCog size={20} />
            User Management
          </Link>
          <Link href="/admin/disputes" className="admin-nav-item">
            <Scale size={20} />
            Dispute Resolution
          </Link>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <div className="admin-avatar">A</div>
            <div>
              <p className="admin-user-name">{admin?.name}</p>
              <p className="admin-user-role">Administrator</p>
            </div>
          </div>
          <button onClick={handleLogout} className="admin-logout-btn">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome back, {admin?.name}. Here's what's happening today.</p>
          </div>
          <div className="admin-topbar-actions" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <button 
              className="admin-login-btn" 
              style={{ marginTop: 0, padding: '8px 16px', width: 'auto', fontSize: '14px', borderRadius: '8px', background: 'transparent', border: '1px solid var(--admin-border)', color: 'white' }}
              onClick={() => router.push('/home')}
            >
              <Home size={16} /> Go to Storefront
            </button>
            <button 
              className="admin-login-btn" 
              style={{ marginTop: 0, padding: '8px 16px', width: 'auto', fontSize: '14px', borderRadius: '8px' }}
              onClick={() => router.push('/admin/users')}
            >
              <Users size={16} /> Manage Users
            </button>
            <span className="admin-live-badge">
              <Activity size={14} />
              Live
            </span>
          </div>
        </div>

        <div className="admin-stats-grid">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="admin-stat-card animate-fade-in" 
              style={{ 
                animationDelay: `${idx * 0.1}s`,
                cursor: stat.link ? 'pointer' : 'default'
              }}
              onClick={() => { if (stat.link) router.push(stat.link); }}
            >
              <div className="admin-stat-icon" style={{ background: stat.bgColor, color: stat.color }}>
                {stat.icon}
              </div>
              <div className="admin-stat-info">
                <span className="admin-stat-value">{stat.value}</span>
                <span className="admin-stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="admin-section-grid">
          <div className="admin-card">
            <div className="admin-card-header">
              <h3><UserCheck size={20} /> Pending Verifications</h3>
              <Link href="/admin/users" className="admin-card-link">
                View All <ChevronRight size={16} />
              </Link>
            </div>
            <div className="admin-card-body">
              {pendingUsers.length === 0 ? (
                <div className="admin-empty-state">
                  <ShieldCheck size={40} />
                  <p>All users are verified!</p>
                </div>
              ) : (
                <div className="admin-list">
                  {pendingUsers.slice(0, 5).map((user) => (
                    <div key={user.id} className="admin-list-item">
                      <div className="admin-list-avatar" style={{ background: 'rgba(245, 158, 11, 0.12)', color: '#f59e0b' }}>
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <div className="admin-list-info">
                        <span className="admin-list-name">{user.name}</span>
                        <span className="admin-list-sub">{user.email}</span>
                      </div>
                      <span className="admin-badge admin-badge-warning">Pending</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="admin-card">
            <div className="admin-card-header">
              <h3><AlertTriangle size={20} /> Open Disputes</h3>
              <Link href="/admin/disputes" className="admin-card-link">
                View All <ChevronRight size={16} />
              </Link>
            </div>
            <div className="admin-card-body">
              {openDisputes.length === 0 ? (
                <div className="admin-empty-state">
                  <ShieldCheck size={40} />
                  <p>No open disputes!</p>
                </div>
              ) : (
                <div className="admin-list">
                  {openDisputes.slice(0, 5).map((dispute) => (
                    <div key={dispute.id} className="admin-list-item">
                      <div className="admin-list-avatar" style={{ background: 'rgba(239, 68, 68, 0.12)', color: '#ef4444' }}>
                        !
                      </div>
                      <div className="admin-list-info">
                        <span className="admin-list-name">{dispute.subject}</span>
                        <span className="admin-list-sub">by {dispute.customerName} • {dispute.date}</span>
                      </div>
                      <span className="admin-badge admin-badge-danger">Open</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="admin-card" style={{ marginTop: '24px' }}>
          <div className="admin-card-header">
            <h3><Package size={20} /> Recent Orders</h3>
          </div>
          <div className="admin-card-body">
            {orders.length === 0 ? (
              <div className="admin-empty-state">
                <Package size={40} />
                <p>No orders yet.</p>
              </div>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>User ID</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((order) => (
                      <tr key={order.id}>
                        <td><strong>#{order.id}</strong></td>
                        <td>{order.userId || 'N/A'}</td>
                        <td>₹{Number(order.total).toLocaleString('en-IN')}</td>
                        <td>
                          <span className={`admin-badge ${order.status === 'Delivered' ? 'admin-badge-success' : 'admin-badge-info'}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboardPage;
