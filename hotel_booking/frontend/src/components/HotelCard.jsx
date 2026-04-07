import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HotelCard.css';

const GRADIENTS = [
  'linear-gradient(135deg, #C45C3A 0%, #E8927A 100%)',
  'linear-gradient(135deg, #2D4A6B 0%, #4A7FA5 100%)',
  'linear-gradient(135deg, #5B4A3F 0%, #8B7355 100%)',
  'linear-gradient(135deg, #3D5A3E 0%, #6B8F5E 100%)',
  'linear-gradient(135deg, #6B3A5B 0%, #A05C8A 100%)',
];

const HotelCard = ({ hotel, index = 0 }) => {
  const navigate = useNavigate();
  const gradient = GRADIENTS[index % GRADIENTS.length];
  const amenitiesList = hotel.amenities ? hotel.amenities.split(',').slice(0, 3) : [];
  const minPrice = 3500;

  return (
    <div className="hotel-card" onClick={() => navigate(`/hotels/${hotel.id}`)}>
      <div className="hotel-card-image" style={{ background: gradient }}>
        <div className="hotel-card-overlay" />
        <div className="hotel-card-initial">{hotel.name.charAt(0)}</div>
        <div className="hotel-card-image-footer">
          <span className="hotel-card-location">📍 {hotel.location}</span>
          <span className="hotel-card-price">from ₹{minPrice.toLocaleString()}</span>
        </div>
        <div className="hotel-card-rating">
          <span>★</span> {hotel.rating}
        </div>
      </div>
      <div className="hotel-card-body">
        <h3 className="hotel-card-name">{hotel.name}</h3>
        <p className="hotel-card-desc">{hotel.description?.substring(0, 80)}...</p>
        <div className="hotel-card-amenities">
          {amenitiesList.map(a => (
            <span key={a} className="amenity-tag">{a.trim()}</span>
          ))}
        </div>
        <div className="hotel-card-footer">
          <span className="hotel-card-link">View details →</span>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
