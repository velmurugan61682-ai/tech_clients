import React from 'react';
import { LogOut, User, Mail, ShieldAlert, KeyRound, CalendarCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  // Extract user initial for avatar icon
  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  const handleLogout = async () => {
    await logout();
  };

  if (!user) {
    return null; // Route guard will handle redirect, return null here to prevent blink
  }

  return (
    <div className="app-container">
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>

      <div className="glass-card dashboard-card">
        {/* Header Block */}
        <div className="dashboard-header">
          <div className="dashboard-title-area">
            <div className="dashboard-avatar">
              {getInitial(user.name)}
            </div>
            <div className="dashboard-welcome">
              <h1>Welcome back, {user.name}!</h1>
              <span>Secured Session Panel</span>
            </div>
          </div>
          <span className="session-badge">
            <KeyRound size={12} />
            Active JWT
          </span>
        </div>

        {/* Info Tiles */}
        <div className="dashboard-grid">
          {/* User ID */}
          <div className="info-tile">
            <span className="info-tile-label">User ID</span>
            <span className="info-tile-value" style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: 'var(--primary)' }}>
              {user._id}
            </span>
          </div>

          {/* User Name */}
          <div className="info-tile">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={14} className="info-tile-label" style={{ color: 'var(--text-muted)' }} />
              <span className="info-tile-label">Full Name</span>
            </div>
            <span className="info-tile-value">{user.name}</span>
          </div>

          {/* User Email */}
          <div className="info-tile">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={14} className="info-tile-label" style={{ color: 'var(--text-muted)' }} />
              <span className="info-tile-label">Email Address</span>
            </div>
            <span className="info-tile-value">{user.email}</span>
          </div>

          {/* Account Creation Date */}
          <div className="info-tile">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CalendarCheck size={14} className="info-tile-label" style={{ color: 'var(--text-muted)' }} />
              <span className="info-tile-label">Member Since</span>
            </div>
            <span className="info-tile-value">
              {user.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              }) : 'N/A'}
            </span>
          </div>
        </div>

        {/* Security Info Panel */}
        <div className="alert-box alert-success" style={{ marginBottom: '2rem', gap: '1rem' }}>
          <ShieldAlert size={24} style={{ flexShrink: 0 }} />
          <div>
            <h4 style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.15rem' }}>Protected Route Verified</h4>
            <p style={{ fontSize: '0.8rem', opacity: 0.85 }}>
              This page is requested client-side only under a valid session authorization bearer header. Tampering with or deleting the local token redirects instantly.
            </p>
          </div>
        </div>

        {/* Footer Logout Action */}
        <div className="logout-container">
          <button onClick={handleLogout} className="btn btn-danger" style={{ width: 'auto', minWidth: '150px' }}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
