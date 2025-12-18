import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { createReservation } from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Input from '../components/Input';
import { Calendar, Clock, Users, User, Mail, Phone } from 'lucide-react';
import './Reservation.css';

const Reservation = () => {
    const { state } = useLocation();
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [error, setError] = useState(null);

    // Derived state or defaults
    const restaurantName = state?.restaurantName || "Gourmet Kitchen";
    const restaurantId = state?.restaurantId || 1;

    const { user } = useAuth(); // Import user from AuthContext

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        const formDataObj = new FormData(e.target);

        const reservationData = {
            restaurantId: restaurantId,
            customerName: formDataObj.get('fullName'),
            reservationTime: `${formDataObj.get('date')}T${formDataObj.get('time')}:00`,
            numberOfGuests: parseInt(formDataObj.get('guests')),
            username: user?.username // Add username to payload
        };

        try {
            await createReservation(reservationData);
            setStatus('success');
        } catch (err) {
            setError("Failed to create reservation. Please try again.");
            console.error(err);
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="page-wrapper">
                <Navbar />
                <main className="container page-content reservation-page">
                    <div className="reservation-container glass text-center">
                        <div style={{ padding: '2rem' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'var(--color-primary)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem auto'
                            }}>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            </div>
                            <h2>Reservation Confirmed!</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                                We have received your booking request. A confirmation email has been sent to you.
                            </p>
                            <Button variant="outline" onClick={() => setStatus('idle')}>Make Another Reservation</Button>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="page-wrapper">
            <Navbar />
            <main className="container page-content reservation-page">
                <div className="reservation-container glass">
                    <div className="reservation-header">
                        <h2>Book a Table</h2>
                        <p>Reserve your spot at {restaurantName}</p>
                    </div>

                    <form className="reservation-form" onSubmit={handleSubmit}>
                        <div className="form-group-row">
                            <Input label="Date" name="date" type="date" icon={Calendar} required />
                            <Input label="Time" name="time" type="time" icon={Clock} required />
                        </div>

                        <Input label="Number of Guests" name="guests" type="number" icon={Users} placeholder="2 Guests" min="1" required />

                        <div className="divider"></div>

                        <Input label="Full Name" name="fullName" icon={User} placeholder="John Doe" required />
                        <Input label="Email" type="email" icon={Mail} placeholder="john@example.com" required />
                        <Input label="Phone Number" type="tel" icon={Phone} placeholder="+1 234 567 8900" required />

                        <Input label="Special Requests" placeholder="Allergies, special occasion..." />

                        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

                        <Button type="submit" variant="primary" size="lg" className="w-full mt-4">Confirm Reservation</Button>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Reservation;
