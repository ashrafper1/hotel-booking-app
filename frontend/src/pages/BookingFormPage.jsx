import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createBooking } from '../services/api.js';
import './BookingFormPage.css';

const BookingFormPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const room = state?.room;

  const today = new Date().toISOString().split('T')[0];
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!room) {
    navigate('/hotels');
    return null;
  }

  const nights = checkIn && checkOut
    ? Math.max(0, Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)))
    : 0;
  const total = nights * room.pricePerNight;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (nights <= 0) return setError('Check-out must be after check-in');
    setLoading(true);
    try {
      const booking = await createBooking(room.id, checkIn, checkOut);
      navigate('/booking/confirm', { state: { booking } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="booking-layout">
        <div className="booking-form-card">
          <h2>Complete your booking</h2>
          {error && <div className="error-msg">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Check-in Date</label>
                <input type="date" value={checkIn} min={today}
                  onChange={e => setCheckIn(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Check-out Date</label>
                <input type="date" value={checkOut} min={checkIn || today}
                  onChange={e => setCheckOut(e.target.value)} required />
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', padding: 14, marginTop: 8 }} disabled={loading}>
              {loading ? 'Confirming...' : 'Confirm Booking'}
            </button>
          </form>
        </div>

        <div className="booking-summary-card">
          <h3>Booking Summary</h3>
          <div className="summary-row"><span>Hotel</span><span>{room.hotel?.name || 'N/A'}</span></div>
          <div className="summary-row"><span>Room Type</span><span>{room.type}</span></div>
          <div className="summary-row"><span>Price/Night</span><span>₹{room.pricePerNight?.toLocaleString()}</span></div>
          <div className="summary-row"><span>Nights</span><span>{nights || '-'}</span></div>
          <div className="summary-divider" />
          <div className="summary-row summary-total"><span>Total</span><span>₹{total.toLocaleString()}</span></div>
        </div>
      </div>
    </div>
  );
};

export default BookingFormPage;
