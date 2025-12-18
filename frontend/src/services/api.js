const API_BASE_URL = 'http://localhost:8080';

const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
};

export const fetchRestaurants = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/restaurants`, {
            headers: getHeaders()
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Could not fetch restaurants:", error);
        throw error;
    }
};

export const addRestaurant = async (restaurantData) => {
    const response = await fetch(`${API_BASE_URL}/restaurants`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(restaurantData)
    });
    if (!response.ok) throw new Error('Failed to add restaurant');
    return await response.json();
};

export const updateRestaurant = async (id, restaurantData) => {
    const response = await fetch(`${API_BASE_URL}/restaurants/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(restaurantData)
    });
    if (!response.ok) throw new Error('Failed to update restaurant');
    return await response.json();
};

export const deleteRestaurant = async (id) => {
    const response = await fetch(`${API_BASE_URL}/restaurants/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to delete restaurant');
};

export const createReservation = async (reservationData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/reservations`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(reservationData),
        });
        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`HTTP error! status: ${response.status}, body: ${errorBody}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Could not create reservation:", error);
        throw error;
    }
};

export const loginUser = async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
    });
    if (!response.ok) throw new Error('Login failed');
    return await response.text(); // returns token string
};

export const registerUser = async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    if (!response.ok) throw new Error('Registration failed');
    return await response.text();
};

export const fetchUserReservations = async (username) => {
    const response = await fetch(`${API_BASE_URL}/reservations/my-reservations?username=${username}`, {
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch reservations');
    return await response.json();
};

export const fetchAllReservations = async () => {
    const response = await fetch(`${API_BASE_URL}/reservations`, {
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch reservations');
    return await response.json();
};

export const cancelReservation = async (id) => {
    const response = await fetch(`${API_BASE_URL}/reservations/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
    });
    if (!response.ok) throw new Error('Failed to cancel reservation');
};
