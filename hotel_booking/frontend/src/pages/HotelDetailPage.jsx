import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHotelById, getRoomsByHotel } from '../services/api.js';
import RoomCard from '../components/RoomCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import './HotelDetailPage.css';

const HotelDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [h, r] = await Promise.all([getHotelById(id), getRoomsByHotel(id)]);
        setHotel(h);
        setRooms(r);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <LoadingSpinner text="Loading hotel details..." />;
  if (error) return <div className="page-container"><div className="error-msg">{error}</div></div>;

  const amenitiesList = hotel.amenities ? hotel.amenities.split(',') : [];

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="hotel-detail-hero">
        <div className="hotel-detail-placeholder">{hotel.name.charAt(0)}</div>
      </div>
      <div className="hotel-detail-info">
        <div className="hotel-detail-top">
          <div>
            <h1>{hotel.name}</h1>
            <p className="hotel-location">📍 {hotel.location}</p>
          </div>
          <span className="hotel-rating-big">★ {hotel.rating}</span>
        </div>
        <p className="hotel-description">{hotel.description}</p>
        <h3>Amenities</h3>
        <div className="amenities-list">
          {amenitiesList.map(a => (
            <span key={a} className="amenity-tag">{a.trim()}</span>
          ))}
        </div>
        <h3 style={{ marginTop: 28 }}>Available Rooms</h3>
        {rooms.length === 0 ? (
          <p className="no-rooms">No rooms available.</p>
        ) : (
          rooms.map(room => <RoomCard key={room.id} room={room} hotelId={id} />)
        )}
      </div>
    </div>
  );
};

export default HotelDetailPage;
