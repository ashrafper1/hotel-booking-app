import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api.js';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (form.password.length < 8) return setError('Password must be at least 8 characters');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.role || 'USER');
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-base-200/50 px-4 py-12">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl border border-base-200">
        <div className="card-body">
          <h1 className="text-3xl font-black text-base-content mb-1">Create account</h1>
          <p className="text-base-content/60 text-sm mb-6">Join HotelApp and start booking!</p>
          
          {error && (
            <div className="alert alert-error text-sm shadow-sm mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>{error}</span>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {[
              { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your full name' },
              { label: 'Email', name: 'email', type: 'email', placeholder: 'you@example.com' },
              { label: 'Password', name: 'password', type: 'password', placeholder: 'Min 8 characters' },
              { label: 'Confirm Password', name: 'confirm', type: 'password', placeholder: 'Re-enter password' }
            ].map(f => (
              <div className="form-control w-full" key={f.name}>
                <label className="label py-1"><span className="label-text font-bold">{f.label}</span></label>
                <input type={f.type} name={f.name} value={form[f.name] || ''} onChange={handleChange} 
                  placeholder={f.placeholder} required className="input input-bordered w-full focus:input-primary" />
              </div>
            ))}
            
            <div className="form-control w-full">
              <label className="label py-1"><span className="label-text font-bold">Account Role</span></label>
              <select name="role" value={form.role || 'USER'} onChange={handleChange} className="select select-bordered w-full focus:select-primary">
                <option value="USER">Standard User (Book Hotels)</option>
                <option value="ADMIN">Administrator (Manage Hotels/Bookings)</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-4" disabled={loading}>
              {loading ? <span className="loading loading-spinner loading-sm"></span> : 'Create Account'}
            </button>
          </form>
          
          <div className="text-center mt-6 text-sm text-base-content/70">
            Already have an account? <Link to="/login" className="link link-primary font-bold">Sign in here</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
