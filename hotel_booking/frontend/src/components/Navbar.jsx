import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import './Navbar.css';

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
    <nav className={`navbar ${scrolled || !isHome ? 'navbar-solid' : 'navbar-transparent'}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">H</span>
          <span className="brand-name">HotelApp</span>
        </Link>
        <div className="navbar-links">
          <Link to="/hotels" className="nav-link">Explore</Link>
          {user ? (
            <>
              <Link to="/my-bookings" className="nav-link">My Trips</Link>
              <Link to="/profile" className="nav-link">{user.name.split(' ')[0]}</Link>
              {user.role === 'ADMIN' && <Link to="/admin" className="nav-link nav-link-admin">Admin</Link>}
              <button onClick={handleLogout} className="navbar-logout">Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Sign In</Link>
              <Link to="/register" className="navbar-register">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
