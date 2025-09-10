import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Clock, Download, MapPin, Users, Star, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { toursData } from '../../../data/toursData';
import './TourDetails.css';

const TourDetails = () => {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    const foundTour = toursData.find(t => t.id === id);
    setTour(foundTour);
  }, [id]);

  if (!tour) {
    return (
      <div className="tour-details-loading">
        <div className="container">
          <h2>Tour not found</h2>
          <p>The tour you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const handleDownloadPDF = () => {
    // In a real app, this would generate and download a PDF
    console.log('Downloading PDF for tour:', tour.name);
    alert('PDF download functionality would be implemented here');
  };

  const handleBookNow = () => {
    // In a real app, this would redirect to booking page
    console.log('Booking tour:', tour.name);
    alert('Booking functionality would be implemented here');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <div className="tab-content">
            <div className="tour-description">
              <p>{tour.description}</p>
            </div>
            <div className="tour-highlights">
              <h3>Highlights</h3>
              <ul className="highlights-list">
                {tour.highlights?.map((highlight, index) => (
                  <li key={index} className="highlight-item">
                    {typeof highlight === 'string' ? (
                      highlight
                    ) : (
                      <div>
                        <strong>{highlight.split(':')[0]}:</strong>
                        {highlight.split(':').slice(1).join(':')}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      
      case 'itinerary':
        return (
          <div className="tab-content">
            {tour.itinerary ? (
              <div className="itinerary-list">
                {tour.itinerary.map((day, index) => (
                  <div key={index} className="itinerary-day">
                    <h3>Day {day.day}: {day.title}</h3>
                    <ul>
                      {day.activities.map((activity, actIndex) => (
                        <li key={actIndex}>{activity}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <p>Detailed itinerary will be provided upon booking.</p>
            )}
          </div>
        );
      
      case 'pricing':
        return (
          <div className="tab-content">
            <div className="pricing-info">
              <div className="price-card">
                <div className="current-price">₹{tour.price.toLocaleString()}</div>
                {tour.originalPrice && (
                  <div className="original-price">₹{tour.originalPrice.toLocaleString()}</div>
                )}
                <div className="price-per-person">per person</div>
              </div>
              <div className="tour-info-grid">
                <div className="info-item">
                  <Users size={20} />
                  <span>Group Size: {tour.groupSize}</span>
                </div>
                <div className="info-item">
                  <Star size={20} />
                  <span>Difficulty: {tour.difficulty}</span>
                </div>
                <div className="info-item">
                  <MapPin size={20} />
                  <span>{tour.location}</span>
                </div>
              </div>
              {tour.bookingInfo && (
                <div className="booking-policies">
                  <h4>Booking Information</h4>
                  <p><strong>Advance Booking:</strong> {tour.bookingInfo.advanceBooking}</p>
                  <p><strong>Cancellation:</strong> {tour.bookingInfo.cancellationPolicy}</p>
                  <p><strong>Payment Options:</strong> {tour.bookingInfo.paymentOptions?.join(', ')}</p>
                </div>
              )}
            </div>
          </div>
        );
      
      case 'inclusions':
        return (
          <div className="tab-content">
            <div className="inclusions-exclusions">
              {tour.inclusions && (
                <div className="inclusions">
                  <h3>What's Included</h3>
                  <ul className="inclusion-list">
                    {tour.inclusions.map((item, index) => (
                      <li key={index} className="inclusion-item included">
                        <CheckCircle size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {tour.exclusions && (
                <div className="exclusions">
                  <h3>What's Not Included</h3>
                  <ul className="inclusion-list">
                    {tour.exclusions.map((item, index) => (
                      <li key={index} className="inclusion-item excluded">
                        <XCircle size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="tour-details">
      <div className="container">
        <div className="tour-details-layout">
          {/* Left Side - Image */}
          <div className="tour-image-section">
            <div className="tour-image-container">
              <img 
                src={tour.image} 
                alt={tour.name}
                className="tour-main-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/600x400/4ade80/ffffff?text=Tour+Image';
                }}
              />
            </div>
          </div>

          {/* Right Side - Details */}
          <div className="tour-info-section">
            <div className="tour-header">
              <h1 className="tour-title">{tour.name}</h1>
              <div className="tour-pricing-header">
                <div className="price-display">
                  <span className="price-from">from</span>
                  <span className="current-price-header">₹{tour.price.toLocaleString()}</span>
                  {tour.originalPrice && (
                    <span className="original-price-header">₹{tour.originalPrice.toLocaleString()}</span>
                  )}
                </div>
              </div>
              <div className="tour-meta">
                <div className="duration-info">
                  <Clock size={20} />
                  <span>{tour.duration}</span>
                </div>
              </div>
            </div>

            {/* Tabs Navigation */}
            <div className="tabs-navigation">
              <button 
                className={`tab-button ${activeTab === 'about' ? 'active' : ''}`}
                onClick={() => setActiveTab('about')}
              >
                About
              </button>
              <button 
                className={`tab-button ${activeTab === 'itinerary' ? 'active' : ''}`}
                onClick={() => setActiveTab('itinerary')}
              >
                Itinerary
              </button>
              <button 
                className={`tab-button ${activeTab === 'pricing' ? 'active' : ''}`}
                onClick={() => setActiveTab('pricing')}
              >
                Pricing
              </button>
              <button 
                className={`tab-button ${activeTab === 'inclusions' ? 'active' : ''}`}
                onClick={() => setActiveTab('inclusions')}
              >
                Inclusions
              </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content-container">
              {renderTabContent()}
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button 
                className="btn-pdf"
                onClick={handleDownloadPDF}
              >
                <Download size={20} />
                PDF
              </button>
              <button 
                className="btn-book-now"
                onClick={handleBookNow}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetails;