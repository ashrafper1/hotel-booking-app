import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyProfile, updateProfile } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import './ProfilePage.css';

const ProfilePage = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getMyProfile().then(p => { setName(p.name); setEmail(p.email); });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true); setSuccess(''); setError('');
    try {
      await updateProfile(name);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => { logoutUser(); navigate('/login'); };

  const initials = name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : '?';

  return (
    <div className="page-container">
      <div className="profile-card">
        <div className="profile-avatar">{initials}</div>
        <h2>{name}</h2>
        <span className={`role-badge ${user?.role === 'ADMIN' ? 'role-admin' : 'role-user'}`}>
          {user?.role}
        </span>

        {success && <div className="success-msg" style={{ marginTop: 16 }}>{success}</div>}
        {error && <div className="error-msg" style={{ marginTop: 16 }}>{error}</div>}

        <form onSubmit={handleSave} className="profile-form">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Email (cannot change)</label>
            <input type="email" value={email} disabled style={{ background: '#f8f8f8', color: '#888' }} />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>

        <button onClick={handleLogout} className="logout-full-btn">Logout</button>
      </div>
    </div>
  );
};

export default ProfilePage;
