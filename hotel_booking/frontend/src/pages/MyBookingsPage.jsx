import React, { useState, useEffect } from 'react';
import { getMyBookings, cancelBooking } from '../services/api.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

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
      await cancelBooking(id);
      setBookings(bookings.map(b => b.id === id ? { ...b, status: 'CANCELLED' } : b));
    } catch (err) {
      setError(err.message);
    } finally {
      setCancelling(null);
    }
  };

  if (loading) return <LoadingSpinner text="Loading your bookings..." />;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl min-h-[70vh]">
      <h2 className="text-3xl font-black mb-6 text-base-content border-b border-base-200 pb-4">My Bookings</h2>
      
      {error && (
        <div className="alert alert-error mb-6 shadow-sm">
          <span>{error}</span>
        </div>
      )}
      
      {bookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-base-200 rounded-3xl border border-dashed border-base-300">
           <span className="text-5xl mb-4">🧳</span>
           <p className="text-base-content/60 font-medium text-lg">No bookings yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b.id} className="card bg-base-100 shadow-md border border-base-200 hover:shadow-lg transition-all duration-300">
              <div className="card-body p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold">{b.room?.hotel?.name}</h3>
                    <div className={`badge font-bold uppercase text-[10px] tracking-widest py-2 px-3 ${b.status === 'CONFIRMED' ? 'badge-success text-success-content' : 'badge-error text-error-content'}`}>
                      {b.status}
                    </div>
                  </div>
                  
                  <div className="flex items-center text-sm font-medium text-base-content/70 gap-2">
                    <span className="badge badge-accent badge-outline font-bold bg-accent/10">{b.room?.roomType}</span>
                    <span className="opacity-50">•</span>
                    <span>{b.checkInDate} <span className="opacity-50">to</span> {b.checkOutDate}</span>
                  </div>
                </div>
                
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-base-200 pt-4 md:pt-0 md:pl-6 gap-3 min-w-[150px]">
                  <div className="text-2xl font-black text-primary">
                    ₹{b.totalPrice?.toLocaleString()}
                  </div>
                  
                  {b.status === 'CONFIRMED' && (
                    <button className="btn btn-error btn-sm btn-outline px-4 rounded-full"
                      onClick={() => handleCancel(b.id)}
                      disabled={cancelling === b.id}>
                      {cancelling === b.id ? <span className="loading loading-spinner loading-xs"></span> : 'Cancel'}
                    </button>
                  )}
                </div>
                
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;
