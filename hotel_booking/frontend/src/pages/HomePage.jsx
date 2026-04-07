import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const CITIES = [
  { name: 'Mumbai', emoji: '🌊' },
  { name: 'Delhi', emoji: '🏛' },
  { name: 'Bangalore', emoji: '🌿' },
  { name: 'Hyderabad', emoji: '💎' },
  { name: 'Chennai', emoji: '🎭' },
  { name: 'Jaipur', emoji: '🏰' },
];

const HomePage = () => {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/hotels?location=${location}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">Discover extraordinary stays</p>
          <h1 className="hero-title">
            Find your<br />
            <em>perfect escape</em>
          </h1>
          <p className="hero-sub">
            Handpicked hotels across India's most beautiful destinations.
          </p>
          <form className="search-card" onSubmit={handleSearch}>
            <div className="search-field">
              <label>Destination</label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="Where are you going?"
              />
            </div>
            <div className="search-divider" />
            <div className="search-field">
              <label>Check In</label>
              <input
                type="date"
                value={checkIn}
                onChange={e => setCheckIn(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="search-divider" />
            <div className="search-field">
              <label>Check Out</label>
              <input
                type="date"
                value={checkOut}
                onChange={e => setCheckOut(e.target.value)}
                min={checkIn || new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="search-divider" />
            <div className="search-field">
              <label>Guests</label>
              <select value={guests} onChange={e => setGuests(e.target.value)}>
                {[1, 2, 3, 4].map(n => (
                  <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="search-btn">Search</button>
          </form>
        </div>
        <div className="hero-decoration">
          <div className="deco-circle deco-1" />
          <div className="deco-circle deco-2" />
          <div className="deco-circle deco-3" />
        </div>
      </section>

      <div className="page-container">
        <div style={{ marginBottom: 48 }}>
          <h2 className="section-title">Popular destinations</h2>
          <p className="section-subtitle">Explore our most loved cities across India</p>
          <div className="cities-grid">
            {CITIES.map(city => (
              <div
                key={city.name}
                className="city-card"
                onClick={() => navigate(`/hotels?location=${city.name}`)}
              >
                <div className="city-emoji">{city.emoji}</div>
                <span className="city-name">{city.name}</span>
                <span className="city-arrow">→</span>
              </div>
            ))}
          </div>
        </div>

        <div className="features-row">
          {[
            { icon: '✦', title: 'Curated hotels', desc: 'Every property hand-selected for quality and experience' },
            { icon: '◈', title: 'Best prices', desc: 'Transparent pricing with no hidden fees or surprises' },
            { icon: '❋', title: 'Easy booking', desc: 'Book in minutes, cancel anytime with full flexibility' },
          ].map(f => (
            <div key={f.title} className="feature-item">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
