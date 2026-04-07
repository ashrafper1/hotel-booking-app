import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyProfile, updateProfile } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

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

  const initials = name ? name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0,2) : '?';

  return (
    <div className="container mx-auto px-4 py-12 flex justify-center min-h-[75vh]">
      <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-200 h-fit">
        <div className="card-body">
          <div className="flex flex-col items-center mb-6 border-b border-base-200 pb-6 pt-4">
            <div className="avatar placeholder mb-4">
              <div className="bg-primary text-primary-content rounded-full w-24 ring ring-primary ring-offset-base-100 ring-offset-4 shadow-lg">
                <span className="text-3xl font-bold">{initials}</span>
              </div>
            </div>
            <h2 className="text-2xl font-black text-base-content mb-2">{name}</h2>
            <div className={`badge font-bold py-2 ${user?.role === 'ADMIN' ? 'badge-secondary' : 'badge-neutral bg-base-300'}`}>
              {user?.role} ACCOUNT
            </div>
          </div>

          {success && (
            <div className="alert alert-success shadow-sm mb-4 py-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>{success}</span>
            </div>
          )}
          
          {error && (
            <div className="alert alert-error shadow-sm mb-4 py-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <div className="form-control w-full">
              <label className="label"><span className="label-text font-bold">Full Name</span></label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required className="input input-bordered w-full" />
            </div>
            
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-bold text-base-content/60">Email</span>
                <span className="label-text-alt text-base-content/50">Cannot be changed</span>
              </label>
              <input type="email" value={email} disabled className="input input-bordered w-full opacity-60 bg-base-200 cursor-not-allowed" />
            </div>
            
            <button type="submit" className="btn btn-primary w-full mt-4" disabled={loading}>
              {loading ? <span className="loading loading-spinner loading-sm"></span> : 'Save Changes'}
            </button>
          </form>

          <div className="divider my-4"></div>
          
          <button onClick={handleLogout} className="btn btn-outline btn-error w-full font-bold">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
