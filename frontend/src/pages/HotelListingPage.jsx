import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getHotels } from '../services/api.js';
import HotelCard from '../components/HotelCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import './HotelListingPage.css';

const HotelListingPage = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();
  const location = searchParams.get('location') || '';

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const data = await getHotels(location);
        setHotels(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [location]);

  if (loading) return <LoadingSpinner text="Finding hotels..." />;

  return (
    <div className="page-container">
      <div className="listing-header">
        <div>
          <h2>{location ? `Hotels in ${location}` : 'All Hotels'}</h2>
          <p>{location ? `Showing results for "${location}"` : 'Explore our curated collection'}</p>
        </div>
        <span className="result-count">{hotels.length} properties</span>
      </div>
      {error && <div className="error-msg">{error}</div>}
      {hotels.length === 0 ? (
        <div className="empty-state">
          <p>No hotels found{location ? ` in "${location}"` : ''}.</p>
        </div>
      ) : (
        <div className="hotels-grid">
          {hotels.map((hotel, index) => <HotelCard key={hotel.id} hotel={hotel} index={index} />)}
        </div>
      )}
    </div>
  );
};

export default HotelListingPage;
