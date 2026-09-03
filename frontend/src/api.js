const API_BASE_URL = 'http://localhost:5123/api';

// Helper to get authorization headers with JWT
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
    };
};

// Central response handler to catch 401 Unauthorized globally
const handleResponse = async (response) => {
    if (response.status === 401) {
        localStorage.removeItem('token');
        window.location.reload(); // Redirects user back to Login view
        throw new Error('Session expired. Please log in again.');
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'An error occurred while processing your request.');
    }

    return response.json();
};

// 1. Fetch all tickets
export const fetchTickets = async () => {
    const response = await fetch(`${API_BASE_URL}/tickets`, {
        headers: getAuthHeaders(),
    });
    return handleResponse(response);
};

// 2. Submit a new ticket
export const createTicket = async (ticketData) => {
    const response = await fetch(`${API_BASE_URL}/tickets`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(ticketData),
    });
    return handleResponse(response);
};

export const updateTicket = async (id, updatedData) => {
  const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(updatedData),
  });
  return handleResponse(response);
};