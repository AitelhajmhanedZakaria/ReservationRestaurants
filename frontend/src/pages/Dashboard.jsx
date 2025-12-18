import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import {
    fetchUserReservations,
    fetchAllReservations,
    fetchRestaurants,
    cancelReservation,
    addRestaurant,
    updateRestaurant,
    deleteRestaurant
} from '../services/api';
import { Trash2, Calendar, MapPin, Clock, Edit2, Plus, X, User } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import './Dashboard.css';

const Dashboard = () => {
    const { user } = useAuth();
    const [reservations, setReservations] = useState([]);
    const [restaurants, setRestaurants] = useState([]);
    const [activeTab, setActiveTab] = useState('reservations');
    const [loading, setLoading] = useState(true);

    // Restaurant Form State
    const [showRestaurantForm, setShowRestaurantForm] = useState(false);
    const [editingRestaurant, setEditingRestaurant] = useState(null);
    const [restaurantFormData, setRestaurantFormData] = useState({ name: '', address: '', type: '' });

    useEffect(() => {
        loadData();
    }, [user, activeTab]);

    const loadData = async () => {
        if (!user) return;
        setLoading(true);
        try {
            if (activeTab === 'reservations') {
                let data;
                if (user.role === 'ADMIN') {
                    data = await fetchAllReservations();
                } else {
                    data = await fetchUserReservations(user.username);
                }
                setReservations(data);
            } else if (activeTab === 'restaurants' && user.role === 'ADMIN') {
                const data = await fetchRestaurants();
                setRestaurants(data);
            }
        } catch (error) {
            console.error("Failed to load data", error);
        }
        setLoading(false);
    };

    const handleCancelReservation = async (id) => {
        if (window.confirm('Are you sure you want to cancel this reservation?')) {
            try {
                await cancelReservation(id);
                loadData();
            } catch (error) {
                alert('Failed to delete');
            }
        }
    };

    // Restaurant CRUD Handlers
    const handleDeleteRestaurant = async (id) => {
        if (window.confirm('Are you sure you want to delete this restaurant? This cannot be undone.')) {
            try {
                await deleteRestaurant(id);
                loadData();
            } catch (error) {
                alert('Failed to delete restaurant');
            }
        }
    };

    const handleEditRestaurant = (restaurant) => {
        setEditingRestaurant(restaurant);
        setRestaurantFormData({ name: restaurant.name, address: restaurant.address, type: restaurant.type });
        setShowRestaurantForm(true);
    };

    const handleAddRestaurant = () => {
        setEditingRestaurant(null);
        setRestaurantFormData({ name: '', address: '', type: '' });
        setShowRestaurantForm(true);
    };

    const handleRestaurantSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingRestaurant) {
                await updateRestaurant(editingRestaurant.id, restaurantFormData);
            } else {
                await addRestaurant(restaurantFormData);
            }
            setShowRestaurantForm(false);
            loadData();
        } catch (error) {
            alert('Failed to save restaurant');
        }
    };

    if (!user) {
        return <div className="text-center p-10 text-white">Please log in to view dashboard.</div>;
    }

    return (
        <div className="page-wrapper">
            <Navbar />
            <main className="container page-content" style={{ paddingTop: '2rem' }}>
                <div className="glass p-8" style={{ minHeight: '60vh' }}>
                    <div className="dashboard-header flex justify-between items-end">
                        <h1 className="dashboard-title text-gradient">
                            {user.role === 'ADMIN' ? 'Admin Dashboard' : `hello, ${user.username}`}
                        </h1>
                    </div>

                    {user.role === 'ADMIN' && (
                        <div className="flex justify-between items-center mb-6">
                            <div className="dashboard-tabs">
                                <button
                                    onClick={() => setActiveTab('reservations')}
                                    className={`tab-btn ${activeTab === 'reservations' ? 'active' : ''}`}
                                >
                                    Reservations
                                </button>
                                <button
                                    onClick={() => setActiveTab('restaurants')}
                                    className={`tab-btn ${activeTab === 'restaurants' ? 'active' : ''}`}
                                >
                                    Restaurants
                                </button>
                            </div>
                            {activeTab === 'restaurants' && (
                                <Button onClick={handleAddRestaurant} variant="primary" size="sm" className="flex items-center gap-2">
                                    <Plus className="w-4 h-4" /> Add Restaurant
                                </Button>
                            )}
                        </div>
                    )}

                    {/* Restaurant Form Modal */}
                    {showRestaurantForm && (
                        <div className="modal-overlay">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h2 className="text-xl font-bold text-white">{editingRestaurant ? 'Edit Restaurant' : 'Add New Restaurant'}</h2>
                                    <button onClick={() => setShowRestaurantForm(false)} className="close-btn"><X className="w-6 h-6" /></button>
                                </div>
                                <form onSubmit={handleRestaurantSubmit} className="flex flex-col gap-4">
                                    <Input
                                        label="Name"
                                        value={restaurantFormData.name}
                                        onChange={(e) => setRestaurantFormData({ ...restaurantFormData, name: e.target.value })}
                                        required
                                    />
                                    <Input
                                        label="Address"
                                        value={restaurantFormData.address}
                                        onChange={(e) => setRestaurantFormData({ ...restaurantFormData, address: e.target.value })}
                                        required
                                    />
                                    <Input
                                        label="Cuisine Type"
                                        value={restaurantFormData.type}
                                        onChange={(e) => setRestaurantFormData({ ...restaurantFormData, type: e.target.value })}
                                        required
                                    />
                                    <Button type="submit" variant="primary">Save Restaurant</Button>
                                </form>
                            </div>
                        </div>
                    )}

                    {loading ? (
                        <div className="text-center py-8 text-secondary">Loading...</div>
                    ) : (
                        activeTab === 'reservations' ? (
                            <div className="dashboard-grid">
                                {reservations.length === 0 ? (
                                    <div className="col-span-full text-center py-10">
                                        <p className="text-gray-400 text-lg">No reservations found.</p>
                                    </div>
                                ) : (
                                    reservations.map(res => (
                                        <div key={res.id} className="dashboard-card">
                                            <div className="card-header">
                                                <h3 className="card-title">Reservation</h3>
                                                <span className="card-tag tag-green">Confirmed</span>
                                            </div>
                                            <div className="card-body">
                                                <div className="card-row">
                                                    <Calendar className="card-icon" />
                                                    <span>{new Date(res.reservationTime).toLocaleDateString()}</span>
                                                </div>
                                                <div className="card-row">
                                                    <Clock className="card-icon" />
                                                    <span>{new Date(res.reservationTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                </div>
                                                <div className="card-row">
                                                    <User className="card-icon" />
                                                    <span>{res.customerName} ({res.numberOfGuests} Guests)</span>
                                                </div>
                                                {user.role === 'ADMIN' && (
                                                    <div className="card-row text-sm text-gray-500 mt-2 pt-2 border-t border-gray-700">
                                                        <span>Booked by: {res.username}</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="card-actions">
                                                <button
                                                    onClick={() => handleCancelReservation(res.id)}
                                                    className="action-btn delete"
                                                    title="Cancel Reservation"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        ) : (
                            <div className="dashboard-grid">
                                {restaurants.map(rest => (
                                    <div key={rest.id} className="dashboard-card">
                                        <div className="card-header">
                                            <h3 className="card-title">{rest.name}</h3>
                                            <span className="card-tag tag-green">{rest.type}</span>
                                        </div>
                                        <div className="card-body">
                                            <div className="card-row">
                                                <MapPin className="card-icon" />
                                                <span>{rest.address}</span>
                                            </div>
                                            <div className="card-row">
                                                <span className="text-sm text-gray-400">ID: {rest.id}</span>
                                            </div>
                                        </div>
                                        <div className="card-actions">
                                            <button
                                                onClick={() => handleEditRestaurant(rest)}
                                                className="action-btn edit"
                                                title="Edit Restaurant"
                                            >
                                                <Edit2 className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteRestaurant(rest.id)}
                                                className="action-btn delete"
                                                title="Delete Restaurant"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Dashboard;
