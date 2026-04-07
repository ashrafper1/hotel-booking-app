import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RoomCard.css';

const RoomCard = ({ room }) => {
  const navigate = useNavigate();
  const amenitiesList = room.amenities ? room.amenities.split(',') : [];

  return (
    <div className={`room-card ${!room.isAvailable ? 'room-card-unavailable' : ''}`}>
      <div className="room-card-left">
        <div className="room-type-pill">{room.type}</div>
        <div className="room-capacity">👤 Up to {room.capacity} guests</div>
        <div className="room-amenities-list">
          {amenitiesList.slice(0, 4).map(a => (
            <span key={a} className="amenity-tag">{a.trim()}</span>
          ))}
        </div>
      </div>
      <div className="room-card-right">
        <div className="room-price-block">
          <span className="room-price">₹{room.pricePerNight?.toLocaleString()}</span>
          <span className="room-price-label">per night</span>
        </div>
        <span className={room.isAvailable ? 'badge-available' : 'badge-unavailable'}>
          {room.isAvailable ? 'Available' : 'Booked'}
        </span>
        <button
          className="btn-primary"
          disabled={!room.isAvailable}
          onClick={(e) => { e.stopPropagation(); room.isAvailable && navigate(`/rooms/${room.id}`); }}
          style={{ marginTop: 12 }}
        >
          {room.isAvailable ? 'Select' : 'Unavailable'}
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
