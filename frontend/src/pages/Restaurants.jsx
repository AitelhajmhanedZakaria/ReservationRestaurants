import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { Search, Filter } from 'lucide-react';
import './Restaurants.css';

import React from 'react';
import { fetchRestaurants } from '../services/api';

const Restaurants = () => {
    const [restaurants, setRestaurants] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    React.useEffect(() => {
        const loadRestaurants = async () => {
            try {
                const data = await fetchRestaurants();
                setRestaurants(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadRestaurants();
    }, []);


    if (loading) return <div className="page-wrapper"><div className="container page-content">Loading...</div></div>;
    if (error) return <div className="page-wrapper"><div className="container page-content">Error: {error}</div></div>;

    return (
        <div className="page-wrapper">
            <Navbar />
            <main className="container page-content">
                <div className="page-header">
                    <h1>Explore Restaurants</h1>
                    <p>Find the perfect spot for any occasion.</p>
                </div>

                <div className="filters-bar glass">
                    <Input
                        placeholder="Search restaurants, cuisines..."
                        icon={Search}
                        containerClassName="search-input"
                    />
                    <div className="filter-actions">
                        <Button variant="outline" size="md">
                            <Filter size={18} /> Filters
                        </Button>
                        <Button variant="primary" size="md">Search</Button>
                    </div>
                </div>

                <div className="restaurants-grid">
                    {restaurants.map(r => (
                        <Card key={r.id} restaurant={r} />
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Restaurants;
