import './Card.css';
import Button from './Button';
import { Star, MapPin, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Card = ({ restaurant }) => {
    const navigate = useNavigate();
    // Fallback data if no restaurant provided
    const {
        name = "Gourmet Kitchen",
        image = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
        rating = 4.8,
        type: cuisine = "Italian", // Map 'type' from backend to 'cuisine'
        address: location = "Downtown, City", // Map 'address' from backend to 'location'
        price = "$$$",
        openTime = "10:00 AM - 11:00 PM"
    } = restaurant || {};

    return (
        <div className="card glass">
            <div className="card-image-wrapper">
                <img src={image} alt={name} className="card-image" />
                <div className="card-badge">{cuisine}</div>
            </div>

            <div className="card-content">
                <div className="card-header">
                    <h3 className="card-title">{name}</h3>
                    <div className="card-rating">
                        <Star size={16} fill="#f59e0b" color="#f59e0b" />
                        <span>{rating}</span>
                    </div>
                </div>

                <div className="card-info">
                    <div className="info-item">
                        <MapPin size={16} />
                        <span>{location}</span>
                    </div>
                    <div className="info-item">
                        <Clock size={16} />
                        <span>{openTime}</span>
                    </div>
                </div>

                <div className="card-footer">
                    <span className="price-tag">{price}</span>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => navigate('/reservations', { state: { restaurantId: restaurant?.id, restaurantName: name } })}>Book Table</Button>
                </div>
            </div>
        </div>
    );
};

export default Card;
