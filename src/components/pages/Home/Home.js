import React, { useState } from 'react';
import { Search, Filter, Star, Award, Users, Shield } from 'lucide-react';
import TourCard from '../../common/TourCard/TourCard';
import { toursData, categories, filters } from '../../../data/toursData';
import './Home.css';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTours = toursData.filter(tour => {
    const matchesCategory = selectedCategory === 'All' || tour.category === selectedCategory;
    const matchesSearch = tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const stats = [
    { icon: <Users size={24} />, number: '2000+', label: 'Happy Travelers' },
    { icon: <Star size={24} />, number: '4.8/5', label: 'Customer Rating' },
    { icon: <Award size={24} />, number: '50+', label: 'Tour Packages' },
    { icon: <Shield size={24} />, number: '100%', label: 'Safe & Secure' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Discover Amazing <span className="gradient-text">Adventures</span>
            </h1>
            <p className="hero-subtitle">
              Explore breathtaking destinations with our expertly curated travel experiences. 
              From mountain treks to cultural journeys, create memories that last a lifetime.
            </p>
            <div className="hero-search">
              <div className="search-input-wrapper">
                <Search size={20} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search destinations, tours..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              <button className="btn btn-primary search-btn">
                Explore Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {/* <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Tours Section */}
      <section className="tours-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Popular Tour Packages</h2>
            <p className="section-subtitle">
              Choose from our handpicked selection of adventure tours and cultural experiences
            </p>
          </div>

          {/* Filters */}
          <div className="filters-container">
            <div className="category-filters">
              {categories.map((category) => (
                <button
                  key={category.name}
                  className={`filter-btn ${selectedCategory === category.name ? 'filter-btn-active' : ''}`}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  <span className="filter-icon">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
            
            <div className="additional-filters">
              {filters.map((filter) => (
                <button
                  key={filter.name}
                  className={`filter-btn filter-btn-outline ${selectedFilter === filter.name ? 'filter-btn-active' : ''}`}
                  onClick={() => setSelectedFilter(selectedFilter === filter.name ? null : filter.name)}
                >
                  <span className="filter-icon">{filter.icon}</span>
                  {filter.name}
                </button>
              ))}
            </div>
          </div>

          {/* Tours Grid */}
          <div className="tours-grid">
            {filteredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>

          {filteredTours.length === 0 && (
            <div className="no-results">
              <h3>No tours found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <h2 className="section-title">Why Choose Trip Margadarshak?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <Shield size={32} />
              </div>
              <h3>Safe & Secure</h3>
              <p>Professional guides and safety equipment for all adventures</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <Star size={32} />
              </div>
              <h3>Expert Guides</h3>
              <p>Local experts who know every trail and hidden gem</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <Award size={32} />
              </div>
              <h3>Best Value</h3>
              <p>Competitive pricing with no compromise on quality</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;