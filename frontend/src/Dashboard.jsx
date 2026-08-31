import React, { useEffect, useState } from 'react';
import { fetchTickets } from './api';

export default function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      setLoading(true);
      const data = await fetchTickets();
      setTickets(data);
    } catch (err) {
      setError('Could not load tickets. Please check your backend connection.');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return { bg: 'rgba(239, 68, 68, 0.15)', text: '#f87171', border: '#ef4444' };
      case 'medium':
        return { bg: 'rgba(245, 158, 11, 0.15)', text: '#fbbf24', border: '#f59e0b' };
      default:
        return { bg: 'rgba(16, 185, 129, 0.15)', text: '#34d399', border: '#10b981' };
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc' }}> Support Tickets</h2>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '4px' }}>
            Manage and track all submitted technical requests
          </p>
        </div>
      </div>

      {loading && <p style={{ color: '#94a3b8' }}>Loading tickets...</p>}
      {error && <p style={{ color: '#ef4444' }}>{error}</p>}

      {!loading && !error && tickets.length === 0 && (
        <div style={{
          backgroundColor: '#1e293b',
          border: '1px dashed #334155',
          borderRadius: '12px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <p style={{ color: '#94a3b8' }}>No tickets found. Click "+ New Ticket" above to submit one!</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {tickets.map((ticket) => {
          const badge = getPriorityBadge(ticket.priority);
          return (
            <div 
              key={ticket.id} 
              style={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #334155', 
                padding: '20px', 
                borderRadius: '12px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <h3 style={{ margin: 0, fontSize: '18px', color: '#f8fafc' }}>{ticket.title}</h3>
                <span style={{ 
                  fontSize: '12px', 
                  fontWeight: '700', 
                  padding: '4px 10px', 
                  borderRadius: '20px',
                  backgroundColor: badge.bg,
                  color: badge.text,
                  border: `1px solid ${badge.border}`
                }}>
                  {ticket.priority || 'Normal'}
                </span>
              </div>
              <p style={{ color: '#cbd5e1', fontSize: '14px', lineHeight: '1.5', marginBottom: '16px' }}>
                {ticket.description}
              </p>
              <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#94a3b8' }}>
                <span>Status: <strong style={{ color: '#38bdf8' }}>{ticket.status || 'Open'}</strong></span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}