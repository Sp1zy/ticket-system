import React, { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
import CreateTicket from './CreateTicket';
import Navbar from './Navbar';

export default function App() {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [view, setView] = useState('dashboard');

    const handleLoginSuccess = (newToken) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setView('dashboard');
    };

    if (!token) {
        return <Login onLoginSuccess={handleLoginSuccess} />;
    }

    return (
        <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh' }}>
            <Navbar
                onLogout={handleLogout}
                onCreateClick={() => setView('create')}
                currentView={view}
            />

            {view === 'create' ? (
                <CreateTicket
                    onBack={() => setView('dashboard')}
                    onTicketCreated={() => setView('dashboard')}
                />
            ) : (
                <Dashboard
                    onLogout={handleLogout}
                    onCreateTicketClick={() => setView('create')}
                />
            )}
        </div>
    );
}