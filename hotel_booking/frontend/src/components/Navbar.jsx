import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = location.pathname === '/';
  const handleLogout = () => { logoutUser(); navigate('/login'); };

  return (
    <div className={`navbar sticky top-0 z-50 transition-all duration-300 ${scrolled || !isHome ? 'bg-base-100 shadow-md py-2' : 'bg-transparent py-4 text-white'}`}>
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className={`btn btn-ghost lg:hidden ${scrolled || !isHome ? '' : 'text-white'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 text-base-content rounded-box w-52">
            <li><Link to="/hotels">Explore</Link></li>
            {user ? (
              <>
                <li><Link to="/my-bookings">My Trips</Link></li>
                <li><Link to="/profile">Profile ({(user?.name || 'User').split(' ')[0]})</Link></li>
                {user.role === 'ADMIN' && <li><Link to="/admin" className="text-secondary font-bold">Admin</Link></li>}
                <li><button onClick={handleLogout}>Sign Out</button></li>
              </>
            ) : (
              <>
                <li><Link to="/login">Sign In</Link></li>
                <li><Link to="/register">Get Started</Link></li>
              </>
            )}
          </ul>
        </div>
        <Link to="/" className={`btn btn-ghost normal-case text-xl font-bold tracking-tight ${scrolled || !isHome ? 'text-primary' : 'text-white'}`}>
          <span className="bg-primary text-primary-content rounded-lg px-2 py-0.5 mr-1 font-extrabold uppercase">H</span>
          HotelApp
        </Link>
      </div>
      <div className="navbar-end hidden lg:flex items-center gap-4">
        <ul className="menu menu-horizontal px-1 font-medium">
          <li><Link to="/hotels" className={`${scrolled || !isHome ? 'text-base-content hover:text-primary' : 'text-white/90 hover:text-white'}`}>Explore</Link></li>
          {user ? (
            <>
              <li><Link to="/my-bookings" className={`${scrolled || !isHome ? 'text-base-content hover:text-primary' : 'text-white/90 hover:text-white'}`}>My Trips</Link></li>
              <li><Link to="/profile" className={`${scrolled || !isHome ? 'text-base-content hover:text-primary' : 'text-white/90 hover:text-white'}`}>{(user?.name || 'User').split(' ')[0]}</Link></li>
              {user.role === 'ADMIN' && <li><Link to="/admin" className="text-secondary font-bold hover:text-secondary-focus">Admin</Link></li>}
              <li><button onClick={handleLogout} className="btn btn-outline btn-sm rounded-full ml-4 font-semibold uppercase">Sign Out</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" className={`font-semibold ${scrolled || !isHome ? 'text-base-content hover:text-primary' : 'text-white/90 hover:text-white'}`}>Sign In</Link></li>
              <Link to="/register" className="btn btn-primary btn-sm rounded-full px-6 ml-2 font-bold shadow-sm">Get Started</Link>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
