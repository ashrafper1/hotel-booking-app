import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { login } from '../services/api.js';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login(email, password);
      // Data from API is { token: "...", user: { id: 1, email: "...", ... } }
      const userObj = data.user || { id: data.userId, name: data.name, role: data.role, email };
      loginUser(userObj, data.token);
      if (userObj.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/');
      }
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
          <p className="text-primary font-bold tracking-wider text-sm uppercase mb-2">Welcome back</p>
          <h1 className="text-3xl font-black text-base-content mb-1 leading-tight">Sign in to<br />your account</h1>
          <p className="text-base-content/60 text-sm mb-6">Don't have an account? <Link to="/register" className="link link-primary font-semibold">Create one free</Link></p>
          
          {error && (
            <div className="alert alert-error text-sm shadow-sm mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>{error}</span>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="form-control w-full">
              <label className="label"><span className="label-text font-bold">Email</span></label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com" required className="input input-bordered w-full focus:input-primary" />
            </div>
            <div className="form-control w-full">
              <label className="label"><span className="label-text font-bold">Password</span></label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Min 8 characters" required className="input input-bordered w-full focus:input-primary" />
            </div>
            <button type="submit" className="btn btn-primary w-full mt-2" disabled={loading}>
              {loading ? <span className="loading loading-spinner loading-sm"></span> : 'Sign In'}
            </button>
          </form>
          
          <div className="divider mt-8 mb-4 lg:py-2 text-xs text-base-content/40 uppercase font-bold">Credentials hint</div>
          <div className="bg-base-200 p-4 rounded-xl text-xs font-mono text-base-content/70 flex flex-col gap-2">
            <div className="flex justify-between"><span>User:</span> <span className="font-bold text-base-content">lokesh@gmail.com / password123</span></div>
            <div className="flex justify-between"><span>Admin:</span> <span className="font-bold text-base-content">admin@hotel.com / admin123</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
