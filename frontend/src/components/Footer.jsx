import './Footer.css';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>ReserveEat</h3>
                        <p>Book your table at the best restaurants in town.</p>
                    </div>

                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Restaurants</a></li>
                            <li><a href="#">Contact</a></li>
                            <li><a href="#">Terms</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>Contact & Social</h4>
                        <div className="social-icons">
                            <span className="icon-wrapper"><Facebook size={20} /></span>
                            <span className="icon-wrapper"><Twitter size={20} /></span>
                            <span className="icon-wrapper"><Instagram size={20} /></span>
                        </div>
                        <p className="email-link"><Mail size={16} /> support@reserveeat.com</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} ReserveEat. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
