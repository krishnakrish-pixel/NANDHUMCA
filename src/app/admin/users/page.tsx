"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useShop } from '../../../context/ShopContext';
import {
  UserCheck, UserX, Search, Filter,
  Shield, LogOut, LayoutDashboard, UserCog,
  Scale, CheckCircle, XCircle, Clock, Mail, Trash2
} from 'lucide-react';

const UserManagementPage = () => {
  const shop = useShop();
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<number | string | null>(null);

  if (!shop) return null;
  const { admin, adminLogout } = shop;

  useEffect(() => {
    if (!admin) {
      router.push('/admin/login');
      return;
    }
    fetchUsers();
  }, [admin, router]);

  useEffect(() => {
    let result = users;
    if (searchTerm) {
      result = result.filter(u =>
        u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filterStatus !== 'all') {
      result = result.filter(u => u.status === filterStatus);
    }
    setFilteredUsers(result);
  }, [users, searchTerm, filterStatus]);

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/users');
      const data = await response.json();
      setUsers(data);
      setFilteredUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateUserStatus = async (userId: number | string, status: string) => {
    setActionLoading(userId);
    try {
      await fetch(`http://localhost:5000/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      setUsers(prev =>
        prev.map(u => u.id === userId ? { ...u, status } : u)
      );
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Failed to update user status');
    } finally {
      setActionLoading(null);
    }
  };

  const deleteUser = async (userId: number | string) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;
    setActionLoading(userId);
    try {
      await fetch(`http://localhost:5000/users/${userId}`, {
        method: 'DELETE'
      });
      setUsers(prev => prev.filter(u => u.id !== userId));
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Failed to delete user');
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
      case 'verified':
        return <span className="admin-badge admin-badge-success"><CheckCircle size={14} /> Verified</span>;
      case 'rejected':
        return <span className="admin-badge admin-badge-danger"><XCircle size={14} /> Rejected</span>;
      case 'pending':
      default:
        return <span className="admin-badge admin-badge-warning"><Clock size={14} /> Pending</span>;
    }
  };

  const pendingCount = users.filter(u => u.status === 'pending').length;
  const verifiedCount = users.filter(u => u.status === 'verified').length;
  const rejectedCount = users.filter(u => u.status === 'rejected').length;

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-spinner-lg"></div>
        <p>Loading users...</p>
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
          <Link href="/admin/users" className="admin-nav-item active">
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
            <h1>User Management</h1>
            <p>Verify, manage, and oversee all registered users.</p>
          </div>
        </div>

        <div className="admin-mini-stats">
          <div className="admin-mini-stat">
            <span className="admin-mini-stat-value">{users.length}</span>
            <span className="admin-mini-stat-label">Total Users</span>
          </div>
          <div className="admin-mini-stat">
            <span className="admin-mini-stat-value" style={{ color: '#f59e0b' }}>{pendingCount}</span>
            <span className="admin-mini-stat-label">Pending</span>
          </div>
          <div className="admin-mini-stat">
            <span className="admin-mini-stat-value" style={{ color: '#10b981' }}>{verifiedCount}</span>
            <span className="admin-mini-stat-label">Verified</span>
          </div>
          <div className="admin-mini-stat">
            <span className="admin-mini-stat-value" style={{ color: '#ef4444' }}>{rejectedCount}</span>
            <span className="admin-mini-stat-label">Rejected</span>
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-header">
            <h3><UserCog size={20} /> All Users</h3>
            <div className="admin-toolbar">
              <div className="admin-search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  id="user-search-input"
                />
              </div>
              <div className="admin-filter-group">
                <Filter size={16} />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="admin-filter-select"
                  id="user-filter-select"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="verified">Verified</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>

          <div className="admin-card-body">
            {filteredUsers.length === 0 ? (
              <div className="admin-empty-state">
                <UserX size={48} />
                <p>No users found matching your criteria.</p>
              </div>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id}>
                        <td>
                          <div className="admin-user-cell">
                            <div className="admin-list-avatar" style={{
                              background: user.status === 'verified'
                                ? 'rgba(16, 185, 129, 0.12)'
                                : user.status === 'rejected'
                                  ? 'rgba(239, 68, 68, 0.12)'
                                  : 'rgba(245, 158, 11, 0.12)',
                              color: user.status === 'verified'
                                ? '#10b981'
                                : user.status === 'rejected'
                                  ? '#ef4444'
                                  : '#f59e0b'
                            }}>
                              {user.name?.charAt(0)?.toUpperCase() || '?'}
                            </div>
                            <span>{user.name}</span>
                          </div>
                        </td>
                        <td>
                          <span className="admin-email-cell">
                            <Mail size={14} /> {user.email}
                          </span>
                        </td>
                        <td>{getStatusBadge(user.status)}</td>
                        <td>
                          <div className="admin-action-btns">
                            {user.status !== 'verified' && (
                              <button
                                className="admin-action-btn admin-action-verify"
                                onClick={() => updateUserStatus(user.id, 'verified')}
                                disabled={actionLoading === user.id}
                                title="Verify User"
                              >
                                <UserCheck size={16} />
                                Verify
                              </button>
                            )}
                            {user.status !== 'rejected' && (
                              <button
                                className="admin-action-btn admin-action-reject"
                                onClick={() => updateUserStatus(user.id, 'rejected')}
                                disabled={actionLoading === user.id}
                                title="Reject User"
                              >
                                <UserX size={16} />
                                Reject
                              </button>
                            )}
                            <button
                                className="admin-action-btn admin-action-delete"
                                onClick={() => deleteUser(user.id)}
                                disabled={actionLoading === user.id}
                                title="Delete User"
                              >
                                <Trash2 size={16} />
                                Delete
                              </button>
                          </div>
                        </td>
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

export default UserManagementPage;
