import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UtensilsCrossed } from 'lucide-react';
import Button from './Button';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <header className="navbar glass">
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    <div className="logo-icon">
                        <UtensilsCrossed size={24} color="white" />
                    </div>
                    <span className="text-gradient">ReserveEat</span>
                </Link>

                <nav className="nav-links">
                    <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
                    <Link to="/restaurants" className={`nav-link ${isActive('/restaurants')}`}>Restaurants</Link>
                    {user && <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>Dashboard</Link>}
                </nav>

                <div className="nav-actions">
                    {user ? (
                        <>
                            <span style={{ color: 'white', marginRight: '1rem' }}>Hi, {user.username || 'User'}</span>
                            <Button variant="ghost" size="sm" onClick={() => { logout(); navigate('/login'); }}>Log Out</Button>
                        </>
                    ) : (
                        <>
                            <Link to="/login"><Button variant="ghost" size="sm">Log In</Button></Link>
                            <Link to="/register"><Button variant="primary" size="sm">Sign Up</Button></Link>
                        </>
                    )}
                </div>
            </div>
        </header >
    );
};

export default Navbar;
