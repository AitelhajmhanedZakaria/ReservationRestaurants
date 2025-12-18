import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { ArrowRight, Star, Calendar, Utensils } from 'lucide-react';
import './Home.css';

const Home = () => {
    const features = [
        { icon: Utensils, title: "Best Dining", desc: "Discover top-rated restaurants in your area." },
        { icon: Calendar, title: "Easy Booking", desc: "Reserve a table in seconds, hassle-free." },
        { icon: Star, title: "VIP Experience", desc: "Get exclusive offers and premium seating." },
    ];

    return (
        <div className="page-wrapper">
            <Navbar />

            <main>
                {/* Hero Section */}
                <section className="hero">
                    <div className="hero-bg">
                        <div className="hero-overlay"></div>
                        <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Restaurant interior" />
                    </div>

                    <div className="container hero-content">
                        <h1 className="hero-title">
                            Experience the Art of <br />
                            <span className="text-gradient">Fine Dining</span>
                        </h1>
                        <p className="hero-subtitle">
                            Book the best tables at the most exclusive restaurants in the city.
                            Taste the extraordinary.
                        </p>
                        <div className="hero-actions">
                            <Link to="/restaurants">
                                <Button size="lg">Find a Table</Button>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="section features-section">
                    <div className="container">
                        <div className="features-grid">
                            {features.map((f, i) => (
                                <div key={i} className="feature-item glass">
                                    <div className="feature-icon">
                                        <f.icon size={24} color="#f43f5e" />
                                    </div>
                                    <h3>{f.title}</h3>
                                    <p>{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Home;
