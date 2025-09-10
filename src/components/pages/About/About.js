import React from 'react';
import { Users, Award, Shield, Heart, MapPin, Star } from 'lucide-react';
import './About.css';

const About = () => {
  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & Lead Guide',
      experience: '8+ Years',
      specialization: 'Mountain Trekking',
      image: 'https://via.placeholder.com/150x150/2E8B57/ffffff?text=RK'
    },
    {
      name: 'Priya Sharma',
      role: 'Adventure Coordinator',
      experience: '5+ Years', 
      specialization: 'Cultural Tours',
      image: 'https://via.placeholder.com/150x150/32CD32/ffffff?text=PS'
    },
    {
      name: 'Arjun Menon',
      role: 'Safety Officer',
      experience: '6+ Years',
      specialization: 'Emergency Response',
      image: 'https://via.placeholder.com/150x150/228B22/ffffff?text=AM'
    }
  ];

  const achievements = [
    {
      icon: <Users size={32} />,
      number: '2000+',
      title: 'Happy Travelers',
      description: 'Adventurers who trusted us with their journeys'
    },
    {
      icon: <Award size={32} />,
      number: '50+',
      title: 'Tour Packages',
      description: 'Carefully curated experiences across India'
    },
    {
      icon: <Shield size={32} />,
      number: '100%',
      title: 'Safety Record',
      description: 'Zero accidents with our professional guidance'
    },
    {
      icon: <Star size={32} />,
      number: '4.8/5',
      title: 'Customer Rating',
      description: 'Based on authentic customer reviews'
    }
  ];

  const values = [
    {
      icon: <Heart size={24} />,
      title: 'Passion for Adventure',
      description: 'We live and breathe adventure. Every trek, every journey is planned with genuine enthusiasm and love for the great outdoors.'
    },
    {
      icon: <Shield size={24} />,
      title: 'Safety First',
      description: 'Your safety is our top priority. We maintain the highest safety standards with trained guides and quality equipment.'
    },
    {
      icon: <Users size={24} />,
      title: 'Community Focus',
      description: 'We believe in responsible tourism that benefits local communities and preserves the natural beauty of our destinations.'
    },
    {
      icon: <Award size={24} />,
      title: 'Excellence in Service',
      description: 'We strive for excellence in every aspect of our service, from planning to execution, ensuring memorable experiences.'
    }
  ];

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-title">
              About <span className="gradient-text">Trip Margadarshak</span>
            </h1>
            <p className="about-subtitle">
              Your trusted companion for unforgettable adventures across India's most beautiful destinations
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2 className="section-title">Our Story</h2>
              <p className="story-paragraph">
                Trip Margadarshak was born from a simple belief: everyone deserves to experience the incredible beauty and diversity that India has to offer. Founded in 2018 by a group of passionate adventurers, we started with a mission to make adventure travel accessible, safe, and memorable for all.
              </p>
              <p className="story-paragraph">
                What began as weekend treks with friends has now grown into a trusted travel company that has guided over 2000+ travelers through some of India's most breathtaking landscapes. From the misty peaks of the Western Ghats to the serene backwaters of Kerala, we've been privileged to share these experiences with adventure seekers from all walks of life.
              </p>
              <p className="story-paragraph">
                Our name "Margadarshak" means "guide" in Sanskrit, and that's exactly what we are - your guides to incredible experiences, hidden gems, and memories that will last a lifetime.
              </p>
            </div>
            <div className="story-image">
              <img src="https://via.placeholder.com/500x400/2E8B57/ffffff?text=Our+Journey" alt="Our Journey" />
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements">
        <div className="container">
          <h2 className="section-title">Our Achievements</h2>
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-item">
                <div className="achievement-icon">
                  {achievement.icon}
                </div>
                <div className="achievement-number">{achievement.number}</div>
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-description">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="our-values">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-item">
                <div className="value-icon">
                  {value.icon}
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="our-team">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-member">
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-info">
                  <h3 className="member-name">{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <div className="member-details">
                    <span className="member-experience">{member.experience}</span>
                    <span className="member-specialization">{member.specialization}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission">
        <div className="container">
          <div className="mission-content">
            <h2 className="section-title">Our Mission</h2>
            <p className="mission-text">
              To provide safe, sustainable, and unforgettable adventure experiences that connect people with nature, foster personal growth, and support local communities. We believe that travel has the power to transform lives and create lasting connections between people and places.
            </p>
            <div className="mission-points">
              <div className="mission-point">
                <MapPin size={20} />
                <span>Explore hidden gems and untouched destinations</span>
              </div>
              <div className="mission-point">
                <Shield size={20} />
                <span>Maintain the highest safety standards</span>
              </div>
              <div className="mission-point">
                <Heart size={20} />
                <span>Support local communities and conservation</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;