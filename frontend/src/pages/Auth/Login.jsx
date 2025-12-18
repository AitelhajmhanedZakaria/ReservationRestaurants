import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginUser } from '../../services/api';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { User, Lock } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = await loginUser({ username, password });
            // In a real app, decode token to get user details. For now mock user structure
            const user = { username, role: username === 'admin' ? 'ADMIN' : 'USER' }; // Mock role logic for immediate feedback
            login(token, user);
            navigate('/restaurants');
        } catch (err) {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="page-wrapper">
            <Navbar />
            <main className="container page-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div className="glass" style={{ padding: '2rem', width: '100%', maxWidth: '400px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Login</h2>
                    {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <Input
                            label="Username"
                            icon={User}
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                        <Input
                            label="Password"
                            type="password"
                            icon={Lock}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <Button type="submit" variant="primary" className="w-full mt-4">Login</Button>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Login;
