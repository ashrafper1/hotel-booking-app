import React, { useState, useEffect } from 'react';
import { getMyBookings, cancelBooking } from '../services/api.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import './MyBookingsPage.css';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getMyBookings().then(setBookings).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setCancelling(id);
    try {
      const updated = await cancelBooking(id);
      setBookings(bookings.map(b => b.id === id ? { ...b, status: 'CANCELLED' } : b));
    } catch (err) {
      setError(err.message);
    } finally {
      setCancelling(null);
    }
  };

  if (loading) return <LoadingSpinner text="Loading your bookings..." />;

  return (
    <div className="page-container">
      <h2 className="page-title">My Bookings</h2>
      {error && <div className="error-msg">{error}</div>}
      {bookings.length === 0 ? (
        <div className="empty-state"><p>No bookings yet.</p></div>
      ) : (
        <div className="bookings-list">
          {bookings.map(b => (
            <div key={b.id} className="booking-item">
              <div className="booking-item-left">
                <div className="booking-hotel">{b.room?.hotel?.name}</div>
                <div className="booking-meta">
                  {b.room?.type} · {b.checkIn} → {b.checkOut}
                </div>
                <div className="booking-price">₹{b.totalPrice?.toLocaleString()}</div>
              </div>
              <div className="booking-item-right">
                <span className={b.status === 'CONFIRMED' ? 'badge-confirmed' : 'badge-cancelled'}>
                  {b.status}
                </span>
                {b.status === 'CONFIRMED' && (
                  <button className="btn-danger"
                    onClick={() => handleCancel(b.id)}
                    disabled={cancelling === b.id}>
                    {cancelling === b.id ? 'Cancelling...' : 'Cancel'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;
