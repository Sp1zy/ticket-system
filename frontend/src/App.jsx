import { useState } from 'react';
import Login from './Login';

export default function App() {
    const [token, setToken] = useState(localStorage.getItem('token') || '');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        setToken('');
    };

    if (!token) {
        return <Login onLoginSuccess={(newToken) => setToken(newToken)} />;
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="mx-auto max-w-4xl rounded-lg bg-white p-6 shadow">
                <div className="flex items-center justify-between border-b pb-4">
                    <h1 className="text-xl font-bold">Helpdesk Dashboard</h1>
                    <button
                        onClick={handleLogout}
                        className="rounded bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>
                <p className="mt-6 text-gray-600">Authentication successful! You are logged in with JWT.</p>
            </div>
        </div>
    );
}