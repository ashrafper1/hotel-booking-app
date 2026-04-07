import React, { useState, useEffect } from 'react';
import { getHotels, createHotel, deleteHotel, getAllBookings, getRoomsByHotel, createRoom } from '../services/api.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import './AdminPage.css';

const AdminPage = () => {
  const [tab, setTab] = useState('hotels');
  const [hotels, setHotels] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newHotel, setNewHotel] = useState({ name: '', location: '', description: '', amenities: '', rating: 4.0 });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const load = async () => {
      const [h, b] = await Promise.all([getHotels(), getAllBookings()]);
      setHotels(h); setBookings(b); setLoading(false);
    };
    load();
  }, []);

  const handleAddHotel = async (e) => {
    e.preventDefault();
    const h = await createHotel({ ...newHotel, rating: parseFloat(newHotel.rating) });
    setHotels([...hotels, h]);
    setNewHotel({ name: '', location: '', description: '', amenities: '', rating: 4.0 });
    setMsg('Hotel added!');
    setTimeout(() => setMsg(''), 2000);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this hotel?')) return;
    await deleteHotel(id);
    setHotels(hotels.filter(h => h.id !== id));
  };

  if (loading) return <LoadingSpinner text="Loading admin panel..." />;

  return (
    <div className="page-container">
      <h2 className="page-title">Admin Panel</h2>
      <div className="admin-tabs">
        {['hotels', 'bookings'].map(t => (
          <button key={t} className={`admin-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {msg && <div className="success-msg">{msg}</div>}

      {tab === 'hotels' && (
        <>
          <div className="admin-section">
            <h3>Add New Hotel</h3>
            <form className="admin-form" onSubmit={handleAddHotel}>
              <input placeholder="Hotel name" value={newHotel.name} onChange={e => setNewHotel({...newHotel, name: e.target.value})} required />
              <input placeholder="Location (Mumbai, Delhi...)" value={newHotel.location} onChange={e => setNewHotel({...newHotel, location: e.target.value})} required />
              <input placeholder="Amenities (WiFi,Pool,Gym)" value={newHotel.amenities} onChange={e => setNewHotel({...newHotel, amenities: e.target.value})} />
              <input placeholder="Rating (0-5)" type="number" step="0.1" min="0" max="5" value={newHotel.rating} onChange={e => setNewHotel({...newHotel, rating: e.target.value})} />
              <button type="submit" className="btn-primary">Add Hotel</button>
            </form>
          </div>
          <div className="admin-section">
            <h3>All Hotels ({hotels.length})</h3>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>ID</th><th>Name</th><th>Location</th><th>Rating</th><th>Action</th></tr></thead>
                <tbody>
                  {hotels.map(h => (
                    <tr key={h.id}>
                      <td>{h.id}</td><td>{h.name}</td><td>{h.location}</td>
                      <td>★ {h.rating}</td>
                      <td><button className="btn-danger" onClick={() => handleDelete(h.id)}>Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === 'bookings' && (
        <div className="admin-section">
          <h3>All Bookings ({bookings.length})</h3>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>ID</th><th>User</th><th>Hotel</th><th>Check-in</th><th>Check-out</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.id}>
                    <td>#{b.id}</td>
                    <td>{b.user?.name}</td>
                    <td>{b.room?.hotel?.name}</td>
                    <td>{b.checkIn}</td>
                    <td>{b.checkOut}</td>
                    <td>₹{b.totalPrice?.toLocaleString()}</td>
                    <td><span className={b.status === 'CONFIRMED' ? 'badge-confirmed' : 'badge-cancelled'}>{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
