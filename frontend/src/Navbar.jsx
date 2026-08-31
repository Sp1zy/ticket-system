import React from 'react';

export default function Navbar({ onLogout, onCreateClick, currentView }) {
  const getUserEmail = () => {
    const token = localStorage.getItem('token');
    if (!token) return 'User';
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return (
        payload.email ||
        payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] ||
        payload.sub ||
        'User'
      );
    } catch {
      return 'User';
    }
  };

  return (
    <nav style={{
      backgroundColor: '#1e293b',
      borderBottom: '1px solid #334155',
      padding: '16px 32px',
      display: 'flex',
      justify: 'space-between',
      alignItems: 'center',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontWeight: '700', fontSize: '18px', color: '#f8fafc', letterSpacing: '-0.02em' }}>
          Helpdesk Portal
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <span style={{ fontSize: '14px', color: '#94a3b8' }}>
          Account: <strong style={{ color: '#3b82f6' }}>{getUserEmail()}</strong>
        </span>

        {currentView === 'dashboard' && (
          <button 
            onClick={onCreateClick}
            style={{
              backgroundColor: '#3b82f6',
              color: '#ffffff',
              border: 'none',
              padding: '8px 16px',
              fontSize: '14px'
            }}
          >
            + New Ticket
          </button>
        )}

        <button 
          onClick={onLogout}
          style={{
            backgroundColor: 'transparent',
            color: '#ef4444',
            border: '1px solid #ef4444',
            padding: '8px 16px',
            fontSize: '14px'
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}