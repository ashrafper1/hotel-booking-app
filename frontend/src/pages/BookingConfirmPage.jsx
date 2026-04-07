import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './BookingConfirmPage.css';

const BookingConfirmPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const booking = state?.booking;

  if (!booking) { navigate('/'); return null; }

  return (
    <div className="page-container">
      <div className="confirm-card">
        <div className="confirm-icon">✓</div>
        <h1>Booking Confirmed!</h1>
        <p className="confirm-sub">A confirmation has been sent to your email.</p>

        <div className="confirm-details">
          <div className="confirm-row"><span>Booking ID</span><strong>#{booking.id}</strong></div>
          <div className="confirm-row"><span>Hotel</span><strong>{booking.room?.hotel?.name}</strong></div>
          <div className="confirm-row"><span>Room Type</span><strong>{booking.room?.type}</strong></div>
          <div className="confirm-row"><span>Check-in</span><strong>{booking.checkIn}</strong></div>
          <div className="confirm-row"><span>Check-out</span><strong>{booking.checkOut}</strong></div>
          <div className="confirm-row confirm-total"><span>Total Paid</span><strong>₹{booking.totalPrice?.toLocaleString()}</strong></div>
        </div>

        <div className="confirm-actions">
          <Link to="/my-bookings" className="btn-primary">View My Bookings</Link>
          <Link to="/" className="btn-secondary">Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmPage;
