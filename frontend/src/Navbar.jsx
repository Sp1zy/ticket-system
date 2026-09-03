import React from 'react';

export default function Navbar({ onLogout, onCreateClick, currentView }) {
  const getUserInfo = () => {
    const token = localStorage.getItem('token');
    if (!token) return { email: 'User', role: 'User' };
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      
      console.log("Decoded Token Payload:", payload);

      const email = 
        payload.email || 
        payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] || 
        payload.sub || 
        'User';
        
      const rawRole = 
        payload.role || 
        payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || 
        payload.RoleId || 
        payload.roleId || 
        payload.Role ||
        'User';

      const role = (
        rawRole === 1 || 
        rawRole === '1' || 
        rawRole.toString().toLowerCase() === 'admin'
      ) ? 'Admin' : 'User';

      return { email, role };
    } catch {
      return { email: 'User', role: 'User' };
    }
  };

  const { email, role } = getUserInfo();

  return (
    <nav style={{
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e2e8f0',
      padding: '16px 32px',
      display: 'flex',
      justify: 'space-between',
      alignItems: 'center',
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '20px' }}>🎫</span>
          <span style={{ fontWeight: '700', fontSize: '18px', color: '#0f172a' }}>
            Enterprise Helpdesk
          </span>
        </div>

        <span style={{ fontSize: '13px', color: '#64748b' }}>
          User: <strong style={{ color: '#0f172a' }}>{email}</strong> ({role})
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {currentView === 'dashboard' && role !== 'Admin' && (
          <button 
            onClick={onCreateClick}
            style={{
              backgroundColor: '#2563eb',
              color: '#ffffff',
              border: 'none',
              padding: '8px 16px',
              fontSize: '13px'
            }}
          >
            + New Ticket
          </button>
        )}

        <button 
          onClick={onLogout}
          style={{
            backgroundColor: '#ffffff',
            color: '#dc2626',
            border: '1px solid #fecaca',
            padding: '8px 16px',
            fontSize: '13px'
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}