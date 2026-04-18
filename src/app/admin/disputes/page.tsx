"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useShop } from '../../../context/ShopContext';
import {
  Shield, LogOut, LayoutDashboard, UserCog, Scale,
  Search, Filter, AlertTriangle, CheckCircle, Clock,
  MessageSquare, ChevronDown, ChevronUp, Send, XCircle
} from 'lucide-react';

const DisputeResolutionPage = () => {
  const shop = useShop();
  const router = useRouter();
  const [disputes, setDisputes] = useState<any[]>([]);
  const [filteredDisputes, setFilteredDisputes] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [expandedDispute, setExpandedDispute] = useState<number | string | null>(null);
  const [resolution, setResolution] = useState('');
  const [actionLoading, setActionLoading] = useState<number | string | null>(null);

  if (!shop) return null;
  const { admin, adminLogout } = shop;

  useEffect(() => {
    if (!admin) {
      router.push('/admin/login');
      return;
    }
    fetchDisputes();
  }, [admin, router]);

  useEffect(() => {
    let result = disputes;
    if (searchTerm) {
      result = result.filter(d =>
        d.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.sellerName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filterStatus !== 'all') {
      result = result.filter(d => d.status === filterStatus);
    }
    setFilteredDisputes(result);
  }, [disputes, searchTerm, filterStatus]);

  const fetchDisputes = async () => {
    try {
      const response = await fetch('http://localhost:5000/disputes');
      const data = await response.json();
      setDisputes(data);
      setFilteredDisputes(data);
    } catch (error) {
      console.error('Error fetching disputes:', error);
    } finally {
      setLoading(false);
    }
  };

  const resolveDispute = async (disputeId: number | string) => {
    if (!resolution.trim()) {
      alert('Please enter a resolution message before resolving.');
      return;
    }
    setActionLoading(disputeId);
    try {
      await fetch(`http://localhost:5000/disputes/${disputeId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'resolved',
          resolution: resolution.trim(),
          resolvedDate: new Date().toISOString().split('T')[0],
          resolvedBy: admin?.name || 'Admin'
        })
      });
      setDisputes(prev =>
        prev.map(d => d.id === disputeId
          ? { ...d, status: 'resolved', resolution: resolution.trim(), resolvedDate: new Date().toISOString().split('T')[0], resolvedBy: admin?.name }
          : d
        )
      );
      setResolution('');
      setExpandedDispute(null);
    } catch (error) {
      console.error('Error resolving dispute:', error);
      alert('Failed to resolve dispute');
    } finally {
      setActionLoading(null);
    }
  };

  const dismissDispute = async (disputeId: number | string) => {
    if (!window.confirm('Are you sure you want to dismiss this dispute?')) return;
    setActionLoading(disputeId);
    try {
      await fetch(`http://localhost:5000/disputes/${disputeId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'dismissed',
          resolvedDate: new Date().toISOString().split('T')[0],
          resolvedBy: admin?.name || 'Admin'
        })
      });
      setDisputes(prev =>
        prev.map(d => d.id === disputeId
          ? { ...d, status: 'dismissed', resolvedDate: new Date().toISOString().split('T')[0], resolvedBy: admin?.name }
          : d
        )
      );
    } catch (error) {
      console.error('Error dismissing dispute:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleLogout = () => {
    adminLogout();
    router.push('/admin/login');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'resolved':
        return <span className="admin-badge admin-badge-success"><CheckCircle size={14} /> Resolved</span>;
      case 'dismissed':
        return <span className="admin-badge admin-badge-muted"><XCircle size={14} /> Dismissed</span>;
      case 'open':
      default:
        return <span className="admin-badge admin-badge-danger"><AlertTriangle size={14} /> Open</span>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <span className="admin-badge admin-badge-danger">High</span>;
      case 'medium':
        return <span className="admin-badge admin-badge-warning">Medium</span>;
      case 'low':
      default:
        return <span className="admin-badge admin-badge-info">Low</span>;
    }
  };

  const openCount = disputes.filter(d => d.status === 'open').length;
  const resolvedCount = disputes.filter(d => d.status === 'resolved').length;
  const dismissedCount = disputes.filter(d => d.status === 'dismissed').length;

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-spinner-lg"></div>
        <p>Loading disputes...</p>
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
          <Link href="/admin/dashboard" className="admin-nav-item">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link href="/admin/users" className="admin-nav-item">
            <UserCog size={20} />
            User Management
          </Link>
          <Link href="/admin/disputes" className="admin-nav-item active">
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
            <h1>Dispute Resolution</h1>
            <p>Mediate and resolve issues between customers and sellers.</p>
          </div>
        </div>

        <div className="admin-mini-stats">
          <div className="admin-mini-stat">
            <span className="admin-mini-stat-value">{disputes.length}</span>
            <span className="admin-mini-stat-label">Total Disputes</span>
          </div>
          <div className="admin-mini-stat">
            <span className="admin-mini-stat-value" style={{ color: '#ef4444' }}>{openCount}</span>
            <span className="admin-mini-stat-label">Open</span>
          </div>
          <div className="admin-mini-stat">
            <span className="admin-mini-stat-value" style={{ color: '#10b981' }}>{resolvedCount}</span>
            <span className="admin-mini-stat-label">Resolved</span>
          </div>
          <div className="admin-mini-stat">
            <span className="admin-mini-stat-value" style={{ color: '#94a3b8' }}>{dismissedCount}</span>
            <span className="admin-mini-stat-label">Dismissed</span>
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-header">
            <h3><Scale size={20} /> All Disputes</h3>
            <div className="admin-toolbar">
              <div className="admin-search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search disputes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  id="dispute-search-input"
                />
              </div>
              <div className="admin-filter-group">
                <Filter size={16} />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="admin-filter-select"
                  id="dispute-filter-select"
                >
                  <option value="all">All Status</option>
                  <option value="open">Open</option>
                  <option value="resolved">Resolved</option>
                  <option value="dismissed">Dismissed</option>
                </select>
              </div>
            </div>
          </div>

          <div className="admin-card-body">
            {filteredDisputes.length === 0 ? (
              <div className="admin-empty-state">
                <Scale size={48} />
                <p>No disputes found.</p>
              </div>
            ) : (
              <div className="admin-dispute-list">
                {filteredDisputes.map((dispute) => (
                  <div key={dispute.id} className={`admin-dispute-item ${expandedDispute === dispute.id ? 'expanded' : ''}`}>
                    <div
                      className="admin-dispute-header"
                      onClick={() => setExpandedDispute(expandedDispute === dispute.id ? null : dispute.id)}
                    >
                      <div className="admin-dispute-main">
                        <div className="admin-dispute-icon" style={{
                          background: dispute.status === 'open' ? 'rgba(239,68,68,0.12)' : 'rgba(16,185,129,0.12)',
                          color: dispute.status === 'open' ? '#ef4444' : '#10b981'
                        }}>
                          {dispute.status === 'open' ? <AlertTriangle size={20} /> : <CheckCircle size={20} />}
                        </div>
                        <div>
                          <h4 className="admin-dispute-subject">{dispute.subject}</h4>
                          <p className="admin-dispute-meta">
                            <span>Customer: <strong>{dispute.customerName}</strong></span>
                            <span className="admin-meta-dot">•</span>
                            <span>Seller: <strong>{dispute.sellerName}</strong></span>
                            <span className="admin-meta-dot">•</span>
                            <span>{dispute.date}</span>
                          </p>
                        </div>
                      </div>
                      <div className="admin-dispute-right">
                        {getPriorityBadge(dispute.priority)}
                        {getStatusBadge(dispute.status)}
                        {expandedDispute === dispute.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </div>

                    {expandedDispute === dispute.id && (
                      <div className="admin-dispute-details">
                        <div className="admin-dispute-description">
                          <h5><MessageSquare size={16} /> Description</h5>
                          <p>{dispute.description}</p>
                        </div>

                        <div className="admin-dispute-parties">
                          <div className="admin-dispute-party">
                            <h5>Customer</h5>
                            <p><strong>{dispute.customerName}</strong></p>
                            <p className="admin-text-muted">{dispute.customerEmail}</p>
                          </div>
                          <div className="admin-dispute-party">
                            <h5>Seller</h5>
                            <p><strong>{dispute.sellerName}</strong></p>
                            <p className="admin-text-muted">{dispute.sellerEmail}</p>
                          </div>
                          {dispute.orderId && (
                            <div className="admin-dispute-party">
                              <h5>Related Order</h5>
                              <p><strong>#{dispute.orderId}</strong></p>
                              <p className="admin-text-muted">Order Reference</p>
                            </div>
                          )}
                        </div>

                        {dispute.status === 'resolved' && dispute.resolution && (
                          <div className="admin-resolution-box">
                            <h5><CheckCircle size={16} /> Resolution</h5>
                            <p>{dispute.resolution}</p>
                            <span className="admin-text-muted">
                              Resolved by {dispute.resolvedBy} on {dispute.resolvedDate}
                            </span>
                          </div>
                        )}

                        {dispute.status === 'dismissed' && (
                          <div className="admin-resolution-box" style={{ borderColor: '#94a3b8' }}>
                            <h5><XCircle size={16} /> Dismissed</h5>
                            <span className="admin-text-muted">
                              Dismissed by {dispute.resolvedBy} on {dispute.resolvedDate}
                            </span>
                          </div>
                        )}

                        {dispute.status === 'open' && (
                          <div className="admin-resolve-form">
                            <h5><Send size={16} /> Resolve this dispute</h5>
                            <textarea
                              className="admin-resolve-textarea"
                              placeholder="Enter your resolution / mediation decision..."
                              value={expandedDispute === dispute.id ? resolution : ''}
                              onChange={(e) => setResolution(e.target.value)}
                              rows={3}
                            />
                            <div className="admin-resolve-actions">
                              <button
                                className="admin-action-btn admin-action-verify"
                                onClick={() => resolveDispute(dispute.id)}
                                disabled={actionLoading === dispute.id}
                              >
                                <CheckCircle size={16} />
                                {actionLoading === dispute.id ? 'Resolving...' : 'Mark as Resolved'}
                              </button>
                              <button
                                className="admin-action-btn admin-action-reject"
                                onClick={() => dismissDispute(dispute.id)}
                                disabled={actionLoading === dispute.id}
                              >
                                <XCircle size={16} />
                                Dismiss
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DisputeResolutionPage;
