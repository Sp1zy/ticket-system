import React, { useEffect, useState } from 'react';
import { fetchTickets, updateTicket } from './api';

export default function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userRole, setUserRole] = useState('User');
useEffect(() => {
  const token = localStorage.getItem('token');
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const rawRole = 
        payload.role || 
        payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || 
        payload.RoleId || 
        payload.roleId || 
        'User';
        
      const role = (rawRole === 1 || rawRole === '1' || rawRole.toString().toLowerCase() === 'admin') 
        ? 'Admin' 
        : 'User';

      setUserRole(role);
    } catch {}
  }
  loadTickets();
}, []);

  const loadTickets = async () => {
    try {
      setLoading(true);
      const data = await fetchTickets();
      setTickets(data);
    } catch (err) {
      setError('Could not load tickets. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (ticket, newStatus) => {
    try {
      await updateTicket(ticket.id, { ...ticket, status: newStatus });
      setTickets(tickets.map(t => t.id === ticket.id ? { ...t, status: newStatus } : t));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return { bg: '#fef2f2', text: '#991b1b', border: '#fecaca' };
      case 'medium':
        return { bg: '#fffbeb', text: '#92400e', border: '#fef3c7' };
      default:
        return { bg: '#f0fdf4', text: '#166534', border: '#bbf7d0' };
    }
  };

  return (
    <div style={{ maxWidth: '850px', margin: '40px auto', padding: '0 24px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px 0' }}>
          Support Tickets {userRole === 'Admin' ? '(Admin View - All Tickets)' : ''}
        </h2>
        <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>
          {userRole === 'Admin' 
            ? 'Administrative panel to manage system-wide requests and update status' 
            : 'Manage and track your submitted technical requests'}
        </p>
      </div>

      {loading && <p style={{ color: '#64748b' }}>Loading tickets...</p>}
      {error && <p style={{ color: '#dc2626' }}>{error}</p>}

      {!loading && !error && tickets.length === 0 && (
        <div style={{
          backgroundColor: '#ffffff',
          border: '1px dashed #cbd5e1',
          borderRadius: '12px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <p style={{ color: '#64748b', margin: 0 }}>No tickets found.</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {tickets.map((ticket) => {
          const badge = getPriorityBadge(ticket.priority);
          return (
            <div 
              key={ticket.id} 
              style={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #e2e8f0', 
                padding: '20px 24px', 
                borderRadius: '12px',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '17px', fontWeight: '600', color: '#0f172a' }}>
                  {ticket.title}
                </h3>
                <span style={{ 
                  fontSize: '12px', 
                  fontWeight: '600', 
                  padding: '4px 10px', 
                  borderRadius: '12px',
                  backgroundColor: badge.bg,
                  color: badge.text,
                  border: `1px solid ${badge.border}`
                }}>
                  {ticket.priority || 'Normal'}
                </span>
              </div>
              <p style={{ color: '#475569', fontSize: '14px', lineHeight: '1.5', margin: '0 0 16px 0' }}>
                {ticket.description}
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: '#64748b' }}>
                <div>
                  Status: {' '}
                  {userRole === 'Admin' ? (
                    <select 
                      value={ticket.status || 'Open'} 
                      onChange={(e) => handleStatusChange(ticket, e.target.value)}
                      style={{ width: 'auto', padding: '4px 8px', fontSize: '12px', display: 'inline-block' }}
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Closed">Closed</option>
                    </select>
                  ) : (
                    <strong style={{ color: '#2563eb', fontWeight: '600' }}>{ticket.status || 'Open'}</strong>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}