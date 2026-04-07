import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRoomById } from '../services/api.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import './RoomDetailPage.css';

const RoomDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRoomById(id).then(setRoom).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!room) return <div className="page-container"><p>Room not found.</p></div>;

  const amenitiesList = room.amenities ? room.amenities.split(',') : [];

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="room-detail-card">
        <div className="room-detail-header">
          <div>
            <span className="room-type-badge">{room.type}</span>
            {room.hotel && <p style={{ fontSize: 14, color: '#666', marginTop: 6 }}>📍 {room.hotel.name}, {room.hotel?.location}</p>}
          </div>
          <span className={room.isAvailable ? 'badge-available' : 'badge-unavailable'}>
            {room.isAvailable ? 'Available' : 'Not Available'}
          </span>
        </div>
        <div className="room-detail-price">₹{room.pricePerNight?.toLocaleString()}<span> / night</span></div>
        <div className="room-detail-meta">
          <div className="meta-item"><strong>Room Type</strong><span>{room.type}</span></div>
          <div className="meta-item"><strong>Max Guests</strong><span>{room.capacity}</span></div>
        </div>
        <h3>Room Amenities</h3>
        <div className="amenities-list" style={{ margin: '10px 0 24px' }}>
          {amenitiesList.map(a => <span key={a} className="amenity-tag">{a.trim()}</span>)}
        </div>
        <button
          className="btn-primary"
          style={{ width: '100%', padding: 14, fontSize: 16 }}
          disabled={!room.isAvailable}
          onClick={() => navigate('/booking', { state: { room } })}
        >
          {room.isAvailable ? 'Book This Room' : 'Room Not Available'}
        </button>
      </div>
    </div>
  );
};

export default RoomDetailPage;
