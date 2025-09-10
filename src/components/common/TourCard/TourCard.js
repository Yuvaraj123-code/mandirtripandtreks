import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, MapPin } from 'lucide-react';
import './TourCard.css';

const TourCard = ({ tour }) => {
  const discount = Math.round(((tour.originalPrice - tour.price) / tour.originalPrice) * 100);

  return (
    <div className="tour-card">
      <div className="tour-card-image">
        <img src={tour.image} alt={tour.name} />
        <div className="tour-card-category">{tour.category}</div>
        {discount > 0 && (
          <div className="tour-card-discount">{discount}% OFF</div>
        )}
      </div>
      
      <div className="tour-card-content">
        <h3 className="tour-card-title">{tour.name}</h3>
        
        <div className="tour-card-info">
          <div className="info-item">
            <Clock size={16} />
            <span>{tour.duration}</span>
          </div>
          <div className="info-item">
            <Users size={16} />
            <span>{tour.groupSize}</span>
          </div>
          <div className="info-item">
            <MapPin size={16} />
            <span>{tour.location}</span>
          </div>
        </div>

        <p className="tour-card-description">{tour.description}</p>

        <div className="tour-card-footer">
          <div className="tour-card-price">
            <span className="price-from">from</span>
            <div className="price-container">
              <span className="current-price">₹ {tour.price.toLocaleString()}</span>
              {tour.originalPrice && (
                <span className="original-price">₹ {tour.originalPrice.toLocaleString()}</span>
              )}
            </div>
          </div>
          
          <Link to={`/tour/${tour.id}`} className="btn btn-primary tour-card-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TourCard;