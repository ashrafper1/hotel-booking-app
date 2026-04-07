# HOTEL BOOKING APPLICATION — COMPLETE FRONTEND DEVELOPMENT PROMPT
# Feed this entire file to an AI coding agent
# Stack: React 18 | React Router v6 | Plain CSS (no Tailwind) | Mock data (no real API yet)
# Goal: Build all screens with dummy data. API integration comes later.

---

## CRITICAL RULES FOR AGENT

1. Use React functional components only. No class components.
2. All dummy data lives ONLY in src/services/mockData.js — never hardcode in components.
3. All API calls live ONLY in src/services/api.js — never fetch() inside components.
4. USE_MOCK = true in api.js — all functions return mock data for now.
5. When backend is ready, only api.js changes. Nothing else.
6. Use React Router v6 for navigation between screens.
7. Store JWT token in localStorage under key "token". Store user object under key "user".
8. No external UI libraries. Plain CSS only. Clean, modern, mobile-friendly design.
9. Every screen must have loading state and error state handled.
10. Match JSON shapes EXACTLY as defined in mockData.js — backend will return same shape.

---

## PROJECT STRUCTURE TO CREATE

```
frontend/
├── package.json
├── public/
│   └── index.html
└── src/
    ├── index.js
    ├── App.js
    ├── App.css
    ├── services/
    │   ├── mockData.js          ← ALL dummy data here
    │   └── api.js               ← ALL API functions here
    ├── context/
    │   └── AuthContext.js       ← global auth state
    ├── components/
    │   ├── Navbar.js            ← top navigation bar
    │   ├── Navbar.css
    │   ├── HotelCard.js         ← reusable hotel card
    │   ├── HotelCard.css
    │   ├── RoomCard.js          ← reusable room card
    │   ├── RoomCard.css
    │   ├── ProtectedRoute.js    ← redirect to login if not logged in
    │   └── LoadingSpinner.js
    └── pages/
        ├── LoginPage.js
        ├── LoginPage.css
        ├── RegisterPage.js
        ├── RegisterPage.css
        ├── HomePage.js
        ├── HomePage.css
        ├── HotelListingPage.js
        ├── HotelListingPage.css
        ├── HotelDetailPage.js
        ├── HotelDetailPage.css
        ├── RoomDetailPage.js
        ├── RoomDetailPage.css
        ├── BookingFormPage.js
        ├── BookingFormPage.css
        ├── BookingConfirmPage.js
        ├── BookingConfirmPage.css
        ├── MyBookingsPage.js
        ├── MyBookingsPage.css
        ├── ProfilePage.js
        ├── ProfilePage.css
        ├── AdminPage.js
        └── AdminPage.css
```

---

## package.json

```json
{
  "name": "hotel-booking-frontend",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "react-scripts": "5.0.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build"
  },
  "browserslist": {
    "production": [">0.2%", "not dead"],
    "development": ["last 1 chrome version"]
  }
}
```

---

## src/services/mockData.js
## THIS FILE IS THE SINGLE SOURCE OF ALL DUMMY DATA

```js
export const mockUsers = [
  {
    id: 1,
    name: "Lokesh Narne",
    email: "lokesh@gmail.com",
    role: "USER",
    createdAt: "2025-01-15T10:00:00"
  },
  {
    id: 2,
    name: "Admin User",
    email: "admin@hotel.com",
    role: "ADMIN",
    createdAt: "2025-01-01T10:00:00"
  }
];

export const mockHotels = [
  {
    id: 1,
    name: "Taj Mumbai",
    location: "Mumbai",
    description: "Experience the pinnacle of luxury at Taj Mumbai. Located in the heart of South Mumbai with stunning views of the Arabian Sea. World-class dining, spa, and concierge services await you.",
    amenities: "WiFi,Pool,Gym,Restaurant,Spa,Bar,Valet Parking",
    rating: 4.8,
    createdAt: "2025-01-01T00:00:00"
  },
  {
    id: 2,
    name: "The Leela Hyderabad",
    location: "Hyderabad",
    description: "A premium urban retreat near HITEC City. Ideal for business and leisure travellers. Features modern architecture, rooftop pool, and multi-cuisine restaurant.",
    amenities: "WiFi,Pool,Spa,Bar,Gym,Conference Rooms,Airport Shuttle",
    rating: 4.6,
    createdAt: "2025-01-02T00:00:00"
  },
  {
    id: 3,
    name: "ITC Grand Chola",
    location: "Chennai",
    description: "Chennai's most iconic 5-star hotel. Inspired by Chola dynasty architecture with impeccable service and exquisite dining options.",
    amenities: "WiFi,Pool,Restaurant,Spa,Valet,Business Center",
    rating: 4.7,
    createdAt: "2025-01-03T00:00:00"
  },
  {
    id: 4,
    name: "Oberoi Bengaluru",
    location: "Bangalore",
    description: "An oasis of calm in the bustling tech city. Lush gardens, infinity pool, and award-winning cuisine make this a favourite for discerning guests.",
    amenities: "WiFi,Pool,Gym,Restaurant,Spa,Valet",
    rating: 4.9,
    createdAt: "2025-01-04T00:00:00"
  },
  {
    id: 5,
    name: "Park Hyatt Delhi",
    location: "Delhi",
    description: "Situated in the diplomatic enclave of Chanakyapuri. Contemporary design, personalised service, and some of Delhi's finest restaurants.",
    amenities: "WiFi,Pool,Gym,Restaurant,Bar,Spa,Airport Transfer",
    rating: 4.7,
    createdAt: "2025-01-05T00:00:00"
  }
];

export const mockRooms = [
  { id: 1, hotelId: 1, type: "SINGLE", pricePerNight: 3500, capacity: 1, isAvailable: true, amenities: "WiFi,AC,TV,Mini Bar" },
  { id: 2, hotelId: 1, type: "DOUBLE", pricePerNight: 5500, capacity: 2, isAvailable: true, amenities: "WiFi,AC,TV,Mini Bar,Bathtub" },
  { id: 3, hotelId: 1, type: "SUITE",  pricePerNight: 12000, capacity: 4, isAvailable: false, amenities: "WiFi,AC,TV,Mini Bar,Jacuzzi,Living Room" },
  { id: 4, hotelId: 2, type: "SINGLE", pricePerNight: 4000, capacity: 1, isAvailable: true, amenities: "WiFi,AC,TV" },
  { id: 5, hotelId: 2, type: "DOUBLE", pricePerNight: 6500, capacity: 2, isAvailable: true, amenities: "WiFi,AC,TV,Balcony" },
  { id: 6, hotelId: 2, type: "SUITE",  pricePerNight: 14000, capacity: 4, isAvailable: true, amenities: "WiFi,AC,TV,Jacuzzi,Kitchenette" },
  { id: 7, hotelId: 3, type: "DOUBLE", pricePerNight: 5000, capacity: 2, isAvailable: true, amenities: "WiFi,AC,TV,Heritage Decor" },
  { id: 8, hotelId: 3, type: "SUITE",  pricePerNight: 15000, capacity: 4, isAvailable: true, amenities: "WiFi,AC,TV,Private Pool,Butler Service" },
  { id: 9, hotelId: 4, type: "SINGLE", pricePerNight: 5500, capacity: 1, isAvailable: true, amenities: "WiFi,AC,TV,Garden View" },
  { id: 10, hotelId: 4, type: "DOUBLE", pricePerNight: 8000, capacity: 2, isAvailable: false, amenities: "WiFi,AC,TV,Pool View,Mini Bar" },
  { id: 11, hotelId: 5, type: "DOUBLE", pricePerNight: 7000, capacity: 2, isAvailable: true, amenities: "WiFi,AC,TV,City View" },
  { id: 12, hotelId: 5, type: "SUITE",  pricePerNight: 18000, capacity: 4, isAvailable: true, amenities: "WiFi,AC,TV,Jacuzzi,Diplomatic Suite" }
];

export const mockBookings = [
  {
    id: 101,
    user: { id: 1, name: "Lokesh Narne", email: "lokesh@gmail.com" },
    room: {
      id: 2,
      type: "DOUBLE",
      pricePerNight: 5500,
      hotel: { id: 1, name: "Taj Mumbai", location: "Mumbai" }
    },
    checkIn: "2025-05-01",
    checkOut: "2025-05-03",
    totalPrice: 11000,
    status: "CONFIRMED",
    createdAt: "2025-04-10T14:30:00"
  },
  {
    id: 102,
    user: { id: 1, name: "Lokesh Narne", email: "lokesh@gmail.com" },
    room: {
      id: 5,
      type: "DOUBLE",
      pricePerNight: 6500,
      hotel: { id: 2, name: "The Leela Hyderabad", location: "Hyderabad" }
    },
    checkIn: "2025-03-15",
    checkOut: "2025-03-17",
    totalPrice: 13000,
    status: "CANCELLED",
    createdAt: "2025-03-01T09:00:00"
  }
];

export const mockLoginResponse = {
  token: "eyJhbGciOiJIUzI1NiJ9.mocktoken.signature",
  userId: 1,
  name: "Lokesh Narne",
  role: "USER"
};

export const mockBookingConfirmResponse = {
  id: 999,
  user: { id: 1, name: "Lokesh Narne", email: "lokesh@gmail.com" },
  room: {
    id: 2,
    type: "DOUBLE",
    pricePerNight: 5500,
    hotel: { id: 1, name: "Taj Mumbai", location: "Mumbai" }
  },
  checkIn: "2025-06-01",
  checkOut: "2025-06-03",
  totalPrice: 11000,
  status: "CONFIRMED",
  createdAt: "2025-04-20T12:00:00"
};
```

---

## src/services/api.js
## ALL API FUNCTIONS. ONLY THIS FILE CHANGES WHEN BACKEND IS READY.

```js
import * as mockData from './mockData';

const USE_MOCK = true; // SET TO false WHEN BACKEND IS READY
const BASE_URL = 'http://localhost:8080/api';

const getToken = () => localStorage.getItem('token');

const authHeader = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
});

// ── AUTH ─────────────────────────────────────────────────────────────

export const login = async (email, password) => {
  if (USE_MOCK) {
    await delay(500);
    if (email === 'lokesh@gmail.com' && password === 'password123') {
      return mockData.mockLoginResponse;
    }
    if (email === 'admin@hotel.com' && password === 'admin123') {
      return { ...mockData.mockLoginResponse, userId: 2, name: 'Admin User', role: 'ADMIN' };
    }
    throw new Error('Invalid email or password');
  }
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error((await res.json()).error);
  return res.json();
};

export const register = async (name, email, password) => {
  if (USE_MOCK) {
    await delay(600);
    return { id: 99, name, email, role: 'USER' };
  }
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  if (!res.ok) throw new Error((await res.json()).error);
  return res.json();
};

// ── HOTELS ───────────────────────────────────────────────────────────

export const getHotels = async (location = '') => {
  if (USE_MOCK) {
    await delay(400);
    if (!location) return mockData.mockHotels;
    return mockData.mockHotels.filter(h =>
      h.location.toLowerCase().includes(location.toLowerCase())
    );
  }
  const res = await fetch(`${BASE_URL}/hotels?location=${location}`);
  if (!res.ok) throw new Error('Failed to fetch hotels');
  return res.json();
};

export const getHotelById = async (id) => {
  if (USE_MOCK) {
    await delay(300);
    const hotel = mockData.mockHotels.find(h => h.id === parseInt(id));
    if (!hotel) throw new Error('Hotel not found');
    return hotel;
  }
  const res = await fetch(`${BASE_URL}/hotels/${id}`);
  if (!res.ok) throw new Error('Hotel not found');
  return res.json();
};

export const createHotel = async (hotelData) => {
  if (USE_MOCK) {
    await delay(500);
    return { id: Date.now(), ...hotelData };
  }
  const res = await fetch(`${BASE_URL}/hotels`, {
    method: 'POST', headers: authHeader(), body: JSON.stringify(hotelData)
  });
  if (!res.ok) throw new Error((await res.json()).error);
  return res.json();
};

export const updateHotel = async (id, hotelData) => {
  if (USE_MOCK) { await delay(400); return { id, ...hotelData }; }
  const res = await fetch(`${BASE_URL}/hotels/${id}`, {
    method: 'PUT', headers: authHeader(), body: JSON.stringify(hotelData)
  });
  if (!res.ok) throw new Error((await res.json()).error);
  return res.json();
};

export const deleteHotel = async (id) => {
  if (USE_MOCK) { await delay(300); return; }
  const res = await fetch(`${BASE_URL}/hotels/${id}`, {
    method: 'DELETE', headers: authHeader()
  });
  if (!res.ok) throw new Error('Failed to delete hotel');
};

// ── ROOMS ────────────────────────────────────────────────────────────

export const getRoomsByHotel = async (hotelId) => {
  if (USE_MOCK) {
    await delay(300);
    return mockData.mockRooms.filter(r => r.hotelId === parseInt(hotelId));
  }
  const res = await fetch(`${BASE_URL}/hotels/${hotelId}/rooms`);
  if (!res.ok) throw new Error('Failed to fetch rooms');
  return res.json();
};

export const getRoomById = async (id) => {
  if (USE_MOCK) {
    await delay(300);
    const room = mockData.mockRooms.find(r => r.id === parseInt(id));
    if (!room) throw new Error('Room not found');
    const hotel = mockData.mockHotels.find(h => h.id === room.hotelId);
    return { ...room, hotel };
  }
  const res = await fetch(`${BASE_URL}/rooms/${id}`);
  if (!res.ok) throw new Error('Room not found');
  return res.json();
};

export const createRoom = async (hotelId, roomData) => {
  if (USE_MOCK) { await delay(400); return { id: Date.now(), hotelId, ...roomData }; }
  const res = await fetch(`${BASE_URL}/hotels/${hotelId}/rooms`, {
    method: 'POST', headers: authHeader(), body: JSON.stringify(roomData)
  });
  if (!res.ok) throw new Error((await res.json()).error);
  return res.json();
};

// ── BOOKINGS ─────────────────────────────────────────────────────────

export const createBooking = async (roomId, checkIn, checkOut) => {
  if (USE_MOCK) {
    await delay(700);
    const room = mockData.mockRooms.find(r => r.id === roomId);
    const hotel = mockData.mockHotels.find(h => h.id === room.hotelId);
    const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    return {
      ...mockData.mockBookingConfirmResponse,
      room: { ...room, hotel },
      checkIn, checkOut,
      totalPrice: nights * room.pricePerNight
    };
  }
  const res = await fetch(`${BASE_URL}/bookings`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({ roomId, checkIn, checkOut })
  });
  if (!res.ok) throw new Error((await res.json()).error);
  return res.json();
};

export const getMyBookings = async () => {
  if (USE_MOCK) {
    await delay(400);
    return mockData.mockBookings;
  }
  const res = await fetch(`${BASE_URL}/bookings/my`, { headers: authHeader() });
  if (!res.ok) throw new Error('Failed to fetch bookings');
  return res.json();
};

export const cancelBooking = async (id) => {
  if (USE_MOCK) {
    await delay(500);
    return { ...mockData.mockBookings[0], id, status: 'CANCELLED' };
  }
  const res = await fetch(`${BASE_URL}/bookings/${id}/cancel`, {
    method: 'PUT', headers: authHeader()
  });
  if (!res.ok) throw new Error((await res.json()).error);
  return res.json();
};

export const getAllBookings = async () => {
  if (USE_MOCK) { await delay(400); return mockData.mockBookings; }
  const res = await fetch(`${BASE_URL}/bookings`, { headers: authHeader() });
  if (!res.ok) throw new Error('Failed to fetch bookings');
  return res.json();
};

// ── USERS ────────────────────────────────────────────────────────────

export const getMyProfile = async () => {
  if (USE_MOCK) {
    await delay(300);
    return mockData.mockUsers[0];
  }
  const res = await fetch(`${BASE_URL}/users/me`, { headers: authHeader() });
  if (!res.ok) throw new Error('Failed to fetch profile');
  return res.json();
};

export const updateProfile = async (name) => {
  if (USE_MOCK) {
    await delay(400);
    return { ...mockData.mockUsers[0], name };
  }
  const res = await fetch(`${BASE_URL}/users/me`, {
    method: 'PUT', headers: authHeader(), body: JSON.stringify({ name })
  });
  if (!res.ok) throw new Error((await res.json()).error);
  return res.json();
};

// helper
const delay = (ms) => new Promise(res => setTimeout(res, ms));
```

---

## src/context/AuthContext.js

```jsx
import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const loginUser = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

---

## src/index.js

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

## src/App.js

```jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import HotelListingPage from './pages/HotelListingPage';
import HotelDetailPage from './pages/HotelDetailPage';
import RoomDetailPage from './pages/RoomDetailPage';
import BookingFormPage from './pages/BookingFormPage';
import BookingConfirmPage from './pages/BookingConfirmPage';
import MyBookingsPage from './pages/MyBookingsPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/hotels" element={<HotelListingPage />} />
          <Route path="/hotels/:id" element={<HotelDetailPage />} />
          <Route path="/rooms/:id" element={<RoomDetailPage />} />

          {/* Protected — login required */}
          <Route path="/booking" element={
            <ProtectedRoute><BookingFormPage /></ProtectedRoute>
          } />
          <Route path="/booking/confirm" element={
            <ProtectedRoute><BookingConfirmPage /></ProtectedRoute>
          } />
          <Route path="/my-bookings" element={
            <ProtectedRoute><MyBookingsPage /></ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute><ProfilePage /></ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute adminOnly><AdminPage /></ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
```

---

## src/App.css

```css
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f5f5f5; color: #1a1a1a; }
a { text-decoration: none; color: inherit; }
button { cursor: pointer; font-family: inherit; }
input, select, textarea { font-family: inherit; }
.page-container { max-width: 1100px; margin: 0 auto; padding: 24px 16px; }
.error-msg { color: #c0392b; background: #fdecea; border: 1px solid #f5c6cb; border-radius: 8px; padding: 10px 14px; font-size: 13px; margin-bottom: 16px; }
.success-msg { color: #155724; background: #d4edda; border: 1px solid #c3e6cb; border-radius: 8px; padding: 10px 14px; font-size: 13px; margin-bottom: 16px; }
.badge-confirmed { background: #d4edda; color: #155724; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
.badge-cancelled { background: #fdecea; color: #721c24; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
.badge-available { background: #d4edda; color: #155724; padding: 3px 10px; border-radius: 20px; font-size: 12px; }
.badge-unavailable { background: #fdecea; color: #721c24; padding: 3px 10px; border-radius: 20px; font-size: 12px; }
.spinner { display: flex; justify-content: center; padding: 60px; font-size: 14px; color: #666; }
.btn-primary { background: #2c3e50; color: white; border: none; padding: 10px 24px; border-radius: 8px; font-size: 14px; font-weight: 500; transition: background .2s; }
.btn-primary:hover { background: #1a252f; }
.btn-primary:disabled { background: #95a5a6; cursor: not-allowed; }
.btn-secondary { background: white; color: #2c3e50; border: 1px solid #2c3e50; padding: 10px 24px; border-radius: 8px; font-size: 14px; font-weight: 500; transition: all .2s; }
.btn-secondary:hover { background: #f0f0f0; }
.btn-danger { background: #e74c3c; color: white; border: none; padding: 8px 18px; border-radius: 8px; font-size: 13px; }
.btn-danger:hover { background: #c0392b; }
```

---

## src/components/ProtectedRoute.js

```jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'ADMIN') return <Navigate to="/" replace />;
  return children;
};

export default ProtectedRoute;
```

---

## src/components/LoadingSpinner.js

```jsx
import React from 'react';
const LoadingSpinner = ({ text = 'Loading...' }) => (
  <div className="spinner">{text}</div>
);
export default LoadingSpinner;
```

---

## src/components/Navbar.js

```jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">HotelApp</Link>
        <div className="navbar-links">
          <Link to="/hotels">Hotels</Link>
          {user ? (
            <>
              <Link to="/my-bookings">My Bookings</Link>
              <Link to="/profile">{user.name.split(' ')[0]}</Link>
              {user.role === 'ADMIN' && <Link to="/admin">Admin</Link>}
              <button onClick={handleLogout} className="navbar-logout">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="navbar-register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
```

## src/components/Navbar.css

```css
.navbar { background: #2c3e50; padding: 0 24px; position: sticky; top: 0; z-index: 100; }
.navbar-inner { max-width: 1100px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; height: 56px; }
.navbar-brand { color: white; font-size: 20px; font-weight: 600; letter-spacing: -0.3px; }
.navbar-links { display: flex; align-items: center; gap: 20px; }
.navbar-links a { color: rgba(255,255,255,0.85); font-size: 14px; transition: color .15s; }
.navbar-links a:hover { color: white; }
.navbar-register { background: white; color: #2c3e50 !important; padding: 6px 16px; border-radius: 6px; font-weight: 500; }
.navbar-logout { background: transparent; border: 1px solid rgba(255,255,255,0.4); color: rgba(255,255,255,0.85); padding: 5px 14px; border-radius: 6px; font-size: 14px; transition: all .15s; }
.navbar-logout:hover { background: rgba(255,255,255,0.1); color: white; }
```

---

## src/components/HotelCard.js

```jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HotelCard.css';

const HotelCard = ({ hotel }) => {
  const navigate = useNavigate();
  const amenitiesList = hotel.amenities ? hotel.amenities.split(',').slice(0, 3) : [];

  return (
    <div className="hotel-card" onClick={() => navigate(`/hotels/${hotel.id}`)}>
      <div className="hotel-card-image">
        <div className="hotel-card-image-placeholder">{hotel.name.charAt(0)}</div>
      </div>
      <div className="hotel-card-body">
        <div className="hotel-card-header">
          <h3>{hotel.name}</h3>
          <span className="hotel-rating">★ {hotel.rating}</span>
        </div>
        <p className="hotel-location">📍 {hotel.location}</p>
        <p className="hotel-desc">{hotel.description?.substring(0, 90)}...</p>
        <div className="hotel-amenities">
          {amenitiesList.map(a => (
            <span key={a} className="amenity-tag">{a.trim()}</span>
          ))}
        </div>
        <button className="btn-primary hotel-card-btn">View Details</button>
      </div>
    </div>
  );
};

export default HotelCard;
```

## src/components/HotelCard.css

```css
.hotel-card { background: white; border-radius: 12px; border: 1px solid #e0e0e0; overflow: hidden; cursor: pointer; transition: transform .2s, box-shadow .2s; }
.hotel-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.1); }
.hotel-card-image { height: 180px; background: linear-gradient(135deg, #2c3e50, #4a6fa5); display: flex; align-items: center; justify-content: center; }
.hotel-card-image-placeholder { font-size: 64px; color: rgba(255,255,255,0.4); font-weight: 700; }
.hotel-card-body { padding: 16px; }
.hotel-card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px; }
.hotel-card-header h3 { font-size: 16px; font-weight: 600; color: #1a1a1a; }
.hotel-rating { background: #f39c12; color: white; padding: 2px 8px; border-radius: 6px; font-size: 13px; font-weight: 500; white-space: nowrap; }
.hotel-location { font-size: 13px; color: #666; margin-bottom: 8px; }
.hotel-desc { font-size: 13px; color: #555; line-height: 1.5; margin-bottom: 10px; }
.hotel-amenities { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
.amenity-tag { background: #f0f4f8; color: #4a6fa5; padding: 3px 10px; border-radius: 20px; font-size: 11px; }
.hotel-card-btn { width: 100%; padding: 10px; }
```

---

## src/components/RoomCard.js

```jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RoomCard.css';

const RoomCard = ({ room, hotelId }) => {
  const navigate = useNavigate();

  return (
    <div className="room-card">
      <div className="room-card-header">
        <div>
          <span className="room-type">{room.type}</span>
          <span className={room.isAvailable ? 'badge-available' : 'badge-unavailable'}>
            {room.isAvailable ? 'Available' : 'Booked'}
          </span>
        </div>
        <div className="room-price">₹{room.pricePerNight.toLocaleString()}<span>/night</span></div>
      </div>
      <div className="room-info">
        <span>👤 Up to {room.capacity} guests</span>
        <span>🛏 {room.type.charAt(0) + room.type.slice(1).toLowerCase()} Room</span>
      </div>
      {room.amenities && (
        <div className="room-amenities">
          {room.amenities.split(',').map(a => (
            <span key={a} className="amenity-tag">{a.trim()}</span>
          ))}
        </div>
      )}
      <button
        className="btn-primary"
        disabled={!room.isAvailable}
        onClick={() => room.isAvailable && navigate(`/rooms/${room.id}`)}
        style={{ width: '100%', marginTop: 12 }}
      >
        {room.isAvailable ? 'Select Room' : 'Not Available'}
      </button>
    </div>
  );
};

export default RoomCard;
```

## src/components/RoomCard.css

```css
.room-card { background: white; border: 1px solid #e0e0e0; border-radius: 12px; padding: 16px; margin-bottom: 12px; }
.room-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; gap: 8px; flex-wrap: wrap; }
.room-type { font-size: 15px; font-weight: 600; margin-right: 10px; }
.room-price { font-size: 20px; font-weight: 700; color: #2c3e50; }
.room-price span { font-size: 13px; font-weight: 400; color: #888; }
.room-info { display: flex; gap: 16px; font-size: 13px; color: #555; margin-bottom: 10px; flex-wrap: wrap; }
.room-amenities { display: flex; flex-wrap: wrap; gap: 5px; }
```

---

## src/pages/LoginPage.js

```jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { login } from '../services/api';
import './LoginPage.css';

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
      loginUser({ id: data.userId, name: data.name, role: data.role, email }, data.token);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome back</h1>
        <p className="auth-sub">Sign in to your HotelApp account</p>
        {error && <div className="error-msg">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="Min 8 characters" required />
          </div>
          <button type="submit" className="btn-primary auth-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="auth-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
        <div className="auth-hint">
          <p>Demo: lokesh@gmail.com / password123</p>
          <p>Admin: admin@hotel.com / admin123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
```

## src/pages/LoginPage.css

```css
.auth-page { min-height: calc(100vh - 56px); display: flex; align-items: center; justify-content: center; padding: 24px; }
.auth-card { background: white; border-radius: 16px; border: 1px solid #e0e0e0; padding: 36px; width: 100%; max-width: 420px; }
.auth-card h1 { font-size: 24px; font-weight: 600; margin-bottom: 6px; }
.auth-sub { font-size: 14px; color: #666; margin-bottom: 24px; }
.form-group { margin-bottom: 16px; }
.form-group label { display: block; font-size: 13px; font-weight: 500; margin-bottom: 6px; color: #333; }
.form-group input { width: 100%; padding: 10px 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 14px; transition: border .15s; }
.form-group input:focus { outline: none; border-color: #2c3e50; }
.auth-btn { width: 100%; padding: 12px; font-size: 15px; margin-top: 8px; }
.auth-link { text-align: center; font-size: 13px; color: #666; margin-top: 20px; }
.auth-link a { color: #2c3e50; font-weight: 500; }
.auth-hint { margin-top: 20px; background: #f8f8f8; border-radius: 8px; padding: 10px 12px; font-size: 12px; color: #888; line-height: 1.8; }
```

---

## src/pages/RegisterPage.js

```jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';
import './RegisterPage.css';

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
      await register(form.name, form.email, form.password);
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create account</h1>
        <p className="auth-sub">Join HotelApp and start booking</p>
        {error && <div className="error-msg">{error}</div>}
        <form onSubmit={handleSubmit}>
          {[
            { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your full name' },
            { label: 'Email', name: 'email', type: 'email', placeholder: 'you@example.com' },
            { label: 'Password', name: 'password', type: 'password', placeholder: 'Min 8 characters' },
            { label: 'Confirm Password', name: 'confirm', type: 'password', placeholder: 'Re-enter password' }
          ].map(f => (
            <div className="form-group" key={f.name}>
              <label>{f.label}</label>
              <input type={f.type} name={f.name} value={form[f.name]}
                onChange={handleChange} placeholder={f.placeholder} required />
            </div>
          ))}
          <button type="submit" className="btn-primary auth-btn" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <p className="auth-link">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
};

export default RegisterPage;
```

## src/pages/RegisterPage.css
```css
/* Same as LoginPage.css — reuse .auth-page, .auth-card, .form-group, .auth-btn, .auth-link */
```

---

## src/pages/HomePage.js

```jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/hotels?location=${location}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
  };

  return (
    <div>
      <div className="hero">
        <div className="hero-content">
          <h1>Find your perfect stay</h1>
          <p>Search from 500+ hotels across India</p>
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-field">
              <label>Location</label>
              <input type="text" value={location} onChange={e => setLocation(e.target.value)}
                placeholder="Mumbai, Hyderabad..." />
            </div>
            <div className="search-field">
              <label>Check In</label>
              <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)}
                min={new Date().toISOString().split('T')[0]} />
            </div>
            <div className="search-field">
              <label>Check Out</label>
              <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)}
                min={checkIn || new Date().toISOString().split('T')[0]} />
            </div>
            <div className="search-field">
              <label>Guests</label>
              <select value={guests} onChange={e => setGuests(e.target.value)}>
                {[1,2,3,4].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
              </select>
            </div>
            <button type="submit" className="search-btn">Search Hotels</button>
          </form>
        </div>
      </div>
      <div className="page-container">
        <h2 className="section-title">Popular destinations</h2>
        <div className="cities-grid">
          {['Mumbai','Delhi','Bangalore','Hyderabad','Chennai'].map(city => (
            <div key={city} className="city-card"
              onClick={() => navigate(`/hotels?location=${city}`)}>
              <div className="city-initial">{city.charAt(0)}</div>
              <span>{city}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
```

## src/pages/HomePage.css

```css
.hero { background: linear-gradient(135deg, #2c3e50 0%, #4a6fa5 100%); padding: 60px 24px; }
.hero-content { max-width: 900px; margin: 0 auto; }
.hero h1 { color: white; font-size: 36px; font-weight: 700; margin-bottom: 8px; }
.hero p { color: rgba(255,255,255,0.8); font-size: 16px; margin-bottom: 32px; }
.search-form { background: white; border-radius: 16px; padding: 20px; display: flex; gap: 12px; flex-wrap: wrap; align-items: flex-end; }
.search-field { flex: 1; min-width: 150px; }
.search-field label { display: block; font-size: 12px; font-weight: 500; color: #555; margin-bottom: 6px; }
.search-field input, .search-field select { width: 100%; padding: 9px 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 14px; }
.search-btn { background: #e67e22; color: white; border: none; padding: 10px 28px; border-radius: 8px; font-size: 14px; font-weight: 600; white-space: nowrap; transition: background .2s; }
.search-btn:hover { background: #d35400; }
.section-title { font-size: 20px; font-weight: 600; margin: 32px 0 16px; }
.cities-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; }
.city-card { background: white; border: 1px solid #e0e0e0; border-radius: 12px; padding: 20px 16px; text-align: center; cursor: pointer; transition: all .2s; font-size: 14px; font-weight: 500; }
.city-card:hover { border-color: #2c3e50; transform: translateY(-2px); }
.city-initial { width: 48px; height: 48px; border-radius: 50%; background: #eef2ff; color: #4a6fa5; font-size: 22px; font-weight: 700; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px; }
```

---

## src/pages/HotelListingPage.js

```jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getHotels } from '../services/api';
import HotelCard from '../components/HotelCard';
import LoadingSpinner from '../components/LoadingSpinner';
import './HotelListingPage.css';

const HotelListingPage = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();
  const location = searchParams.get('location') || '';

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const data = await getHotels(location);
        setHotels(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [location]);

  if (loading) return <LoadingSpinner text="Finding hotels..." />;

  return (
    <div className="page-container">
      <div className="listing-header">
        <h2>{location ? `Hotels in ${location}` : 'All Hotels'}</h2>
        <span className="result-count">{hotels.length} found</span>
      </div>
      {error && <div className="error-msg">{error}</div>}
      {hotels.length === 0 ? (
        <div className="empty-state">
          <p>No hotels found{location ? ` in "${location}"` : ''}.</p>
        </div>
      ) : (
        <div className="hotels-grid">
          {hotels.map(hotel => <HotelCard key={hotel.id} hotel={hotel} />)}
        </div>
      )}
    </div>
  );
};

export default HotelListingPage;
```

## src/pages/HotelListingPage.css

```css
.listing-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
.listing-header h2 { font-size: 22px; font-weight: 600; }
.result-count { font-size: 13px; color: #888; background: #f0f0f0; padding: 4px 12px; border-radius: 20px; }
.hotels-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
.empty-state { text-align: center; padding: 60px; color: #888; font-size: 15px; background: white; border-radius: 12px; border: 1px solid #e0e0e0; }
```

---

## src/pages/HotelDetailPage.js

```jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHotelById, getRoomsByHotel } from '../services/api';
import RoomCard from '../components/RoomCard';
import LoadingSpinner from '../components/LoadingSpinner';
import './HotelDetailPage.css';

const HotelDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [h, r] = await Promise.all([getHotelById(id), getRoomsByHotel(id)]);
        setHotel(h);
        setRooms(r);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <LoadingSpinner text="Loading hotel details..." />;
  if (error) return <div className="page-container"><div className="error-msg">{error}</div></div>;

  const amenitiesList = hotel.amenities ? hotel.amenities.split(',') : [];

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="hotel-detail-hero">
        <div className="hotel-detail-placeholder">{hotel.name.charAt(0)}</div>
      </div>
      <div className="hotel-detail-info">
        <div className="hotel-detail-top">
          <div>
            <h1>{hotel.name}</h1>
            <p className="hotel-location">📍 {hotel.location}</p>
          </div>
          <span className="hotel-rating-big">★ {hotel.rating}</span>
        </div>
        <p className="hotel-description">{hotel.description}</p>
        <h3>Amenities</h3>
        <div className="amenities-list">
          {amenitiesList.map(a => (
            <span key={a} className="amenity-tag">{a.trim()}</span>
          ))}
        </div>
        <h3 style={{ marginTop: 28 }}>Available Rooms</h3>
        {rooms.length === 0 ? (
          <p className="no-rooms">No rooms available.</p>
        ) : (
          rooms.map(room => <RoomCard key={room.id} room={room} hotelId={id} />)
        )}
      </div>
    </div>
  );
};

export default HotelDetailPage;
```

## src/pages/HotelDetailPage.css

```css
.back-btn { background: none; border: 1px solid #ddd; padding: 7px 16px; border-radius: 8px; font-size: 13px; margin-bottom: 16px; color: #555; transition: all .15s; }
.back-btn:hover { background: #f0f0f0; }
.hotel-detail-hero { height: 240px; background: linear-gradient(135deg, #2c3e50, #4a6fa5); border-radius: 16px; display: flex; align-items: center; justify-content: center; margin-bottom: 24px; }
.hotel-detail-placeholder { font-size: 96px; color: rgba(255,255,255,0.25); font-weight: 700; }
.hotel-detail-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; flex-wrap: wrap; gap: 8px; }
.hotel-detail-top h1 { font-size: 26px; font-weight: 700; }
.hotel-rating-big { background: #f39c12; color: white; padding: 6px 14px; border-radius: 8px; font-size: 18px; font-weight: 600; }
.hotel-description { font-size: 14px; color: #555; line-height: 1.7; margin-bottom: 20px; }
.hotel-detail-info h3 { font-size: 16px; font-weight: 600; margin-bottom: 10px; }
.amenities-list { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
.no-rooms { color: #888; font-size: 14px; }
```

---

## src/pages/RoomDetailPage.js

```jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRoomById } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import './RoomDetailPage.css';

const RoomDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRoomById(id).then(setRoom).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!room) return <div className="page-container"><p>Room not found.</p></div>;

  const amenitiesList = room.amenities ? room.amenities.split(',') : [];

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="room-detail-card">
        <div className="room-detail-header">
          <div>
            <span className="room-type-badge">{room.type}</span>
            {room.hotel && <p style={{ fontSize: 14, color: '#666', marginTop: 6 }}>📍 {room.hotel.name}, {room.hotel?.location}</p>}
          </div>
          <span className={room.isAvailable ? 'badge-available' : 'badge-unavailable'}>
            {room.isAvailable ? 'Available' : 'Not Available'}
          </span>
        </div>
        <div className="room-detail-price">₹{room.pricePerNight?.toLocaleString()}<span> / night</span></div>
        <div className="room-detail-meta">
          <div className="meta-item"><strong>Room Type</strong><span>{room.type}</span></div>
          <div className="meta-item"><strong>Max Guests</strong><span>{room.capacity}</span></div>
        </div>
        <h3>Room Amenities</h3>
        <div className="amenities-list" style={{ margin: '10px 0 24px' }}>
          {amenitiesList.map(a => <span key={a} className="amenity-tag">{a.trim()}</span>)}
        </div>
        <button
          className="btn-primary"
          style={{ width: '100%', padding: 14, fontSize: 16 }}
          disabled={!room.isAvailable}
          onClick={() => navigate('/booking', { state: { room } })}
        >
          {room.isAvailable ? 'Book This Room' : 'Room Not Available'}
        </button>
      </div>
    </div>
  );
};

export default RoomDetailPage;
```

## src/pages/RoomDetailPage.css

```css
.room-detail-card { background: white; border-radius: 16px; border: 1px solid #e0e0e0; padding: 28px; max-width: 640px; }
.room-detail-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; flex-wrap: wrap; gap: 8px; }
.room-type-badge { background: #2c3e50; color: white; padding: 6px 16px; border-radius: 8px; font-size: 15px; font-weight: 600; }
.room-detail-price { font-size: 32px; font-weight: 700; color: #2c3e50; margin-bottom: 20px; }
.room-detail-price span { font-size: 16px; font-weight: 400; color: #888; }
.room-detail-meta { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
.meta-item { background: #f8f8f8; border-radius: 10px; padding: 14px 20px; flex: 1; min-width: 120px; }
.meta-item strong { display: block; font-size: 11px; color: #888; margin-bottom: 4px; text-transform: uppercase; letter-spacing: .05em; }
.meta-item span { font-size: 16px; font-weight: 600; }
.room-detail-card h3 { font-size: 15px; font-weight: 600; }
```

---

## src/pages/BookingFormPage.js

```jsx
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createBooking } from '../services/api';
import './BookingFormPage.css';

const BookingFormPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const room = state?.room;

  const today = new Date().toISOString().split('T')[0];
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!room) {
    navigate('/hotels');
    return null;
  }

  const nights = checkIn && checkOut
    ? Math.max(0, Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)))
    : 0;
  const total = nights * room.pricePerNight;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (nights <= 0) return setError('Check-out must be after check-in');
    setLoading(true);
    try {
      const booking = await createBooking(room.id, checkIn, checkOut);
      navigate('/booking/confirm', { state: { booking } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="booking-layout">
        <div className="booking-form-card">
          <h2>Complete your booking</h2>
          {error && <div className="error-msg">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Check-in Date</label>
                <input type="date" value={checkIn} min={today}
                  onChange={e => setCheckIn(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Check-out Date</label>
                <input type="date" value={checkOut} min={checkIn || today}
                  onChange={e => setCheckOut(e.target.value)} required />
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', padding: 14, marginTop: 8 }} disabled={loading}>
              {loading ? 'Confirming...' : 'Confirm Booking'}
            </button>
          </form>
        </div>

        <div className="booking-summary-card">
          <h3>Booking Summary</h3>
          <div className="summary-row"><span>Hotel</span><span>{room.hotel?.name || 'N/A'}</span></div>
          <div className="summary-row"><span>Room Type</span><span>{room.type}</span></div>
          <div className="summary-row"><span>Price/Night</span><span>₹{room.pricePerNight?.toLocaleString()}</span></div>
          <div className="summary-row"><span>Nights</span><span>{nights || '-'}</span></div>
          <div className="summary-divider" />
          <div className="summary-row summary-total"><span>Total</span><span>₹{total.toLocaleString()}</span></div>
        </div>
      </div>
    </div>
  );
};

export default BookingFormPage;
```

## src/pages/BookingFormPage.css

```css
.booking-layout { display: flex; gap: 24px; flex-wrap: wrap; }
.booking-form-card { flex: 2; min-width: 280px; background: white; border-radius: 16px; border: 1px solid #e0e0e0; padding: 28px; }
.booking-form-card h2 { font-size: 20px; font-weight: 600; margin-bottom: 20px; }
.form-row { display: flex; gap: 12px; }
.form-row .form-group { flex: 1; }
.form-group { margin-bottom: 16px; }
.form-group label { display: block; font-size: 13px; font-weight: 500; margin-bottom: 6px; }
.form-group input { width: 100%; padding: 10px 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 14px; }
.booking-summary-card { flex: 1; min-width: 240px; background: white; border-radius: 16px; border: 1px solid #e0e0e0; padding: 24px; height: fit-content; }
.booking-summary-card h3 { font-size: 16px; font-weight: 600; margin-bottom: 16px; }
.summary-row { display: flex; justify-content: space-between; font-size: 14px; padding: 8px 0; color: #555; }
.summary-row span:last-child { font-weight: 500; color: #1a1a1a; }
.summary-divider { border: none; border-top: 1px solid #eee; margin: 8px 0; }
.summary-total { font-size: 16px; }
.summary-total span { font-weight: 700 !important; color: #2c3e50 !important; }
```

---

## src/pages/BookingConfirmPage.js

```jsx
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
```

## src/pages/BookingConfirmPage.css

```css
.confirm-card { background: white; border-radius: 16px; border: 1px solid #e0e0e0; padding: 40px; max-width: 500px; margin: 0 auto; text-align: center; }
.confirm-icon { width: 64px; height: 64px; background: #d4edda; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; color: #28a745; margin: 0 auto 16px; }
.confirm-card h1 { font-size: 24px; font-weight: 700; margin-bottom: 8px; }
.confirm-sub { font-size: 14px; color: #666; margin-bottom: 28px; }
.confirm-details { background: #f8f9fa; border-radius: 12px; padding: 20px; text-align: left; margin-bottom: 24px; }
.confirm-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; font-size: 14px; color: #555; }
.confirm-row:last-child { border-bottom: none; }
.confirm-row strong { color: #1a1a1a; }
.confirm-total { margin-top: 4px; font-size: 16px; }
.confirm-total strong { color: #2c3e50 !important; font-size: 18px; }
.confirm-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
```

---

## src/pages/MyBookingsPage.js

```jsx
import React, { useState, useEffect } from 'react';
import { getMyBookings, cancelBooking } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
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
```

## src/pages/MyBookingsPage.css

```css
.page-title { font-size: 22px; font-weight: 600; margin-bottom: 20px; }
.bookings-list { display: flex; flex-direction: column; gap: 12px; }
.booking-item { background: white; border: 1px solid #e0e0e0; border-radius: 12px; padding: 18px 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
.booking-hotel { font-size: 16px; font-weight: 600; margin-bottom: 4px; }
.booking-meta { font-size: 13px; color: #666; margin-bottom: 6px; }
.booking-price { font-size: 15px; font-weight: 600; color: #2c3e50; }
.booking-item-right { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
```

---

## src/pages/ProfilePage.js

```jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyProfile, updateProfile } from '../services/api';
import { useAuth } from '../context/AuthContext';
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
```

## src/pages/ProfilePage.css

```css
.profile-card { background: white; border-radius: 16px; border: 1px solid #e0e0e0; padding: 36px; max-width: 480px; margin: 0 auto; text-align: center; }
.profile-avatar { width: 72px; height: 72px; border-radius: 50%; background: #2c3e50; color: white; font-size: 26px; font-weight: 600; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; }
.profile-card h2 { font-size: 20px; font-weight: 600; margin-bottom: 8px; }
.role-badge { font-size: 11px; padding: 3px 12px; border-radius: 20px; font-weight: 500; }
.role-user { background: #e8f4fd; color: #2980b9; }
.role-admin { background: #fef9e7; color: #e67e22; }
.profile-form { text-align: left; margin-top: 24px; }
.logout-full-btn { width: 100%; margin-top: 14px; background: transparent; border: 1px solid #e74c3c; color: #e74c3c; padding: 10px; border-radius: 8px; font-size: 14px; transition: all .2s; }
.logout-full-btn:hover { background: #fdecea; }
```

---

## src/pages/AdminPage.js

```jsx
import React, { useState, useEffect } from 'react';
import { getHotels, createHotel, deleteHotel, getAllBookings, getRoomsByHotel, createRoom } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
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
```

## src/pages/AdminPage.css

```css
.admin-tabs { display: flex; gap: 8px; margin-bottom: 20px; }
.admin-tab { padding: 8px 20px; border: 1px solid #ddd; border-radius: 8px; background: white; font-size: 14px; color: #555; transition: all .15s; }
.admin-tab.active { background: #2c3e50; color: white; border-color: #2c3e50; }
.admin-section { background: white; border-radius: 12px; border: 1px solid #e0e0e0; padding: 20px; margin-bottom: 16px; }
.admin-section h3 { font-size: 15px; font-weight: 600; margin-bottom: 14px; }
.admin-form { display: flex; gap: 8px; flex-wrap: wrap; }
.admin-form input { flex: 1; min-width: 150px; padding: 9px 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 13px; }
.admin-table-wrap { overflow-x: auto; }
.admin-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.admin-table th { text-align: left; padding: 10px 12px; border-bottom: 2px solid #eee; color: #555; font-weight: 600; }
.admin-table td { padding: 10px 12px; border-bottom: 1px solid #f0f0f0; }
.admin-table tr:last-child td { border-bottom: none; }
```

---

## HOW TO RUN

```bash
cd frontend
npm install
npm start
# Opens at http://localhost:3000

# Test login credentials:
# User:  lokesh@gmail.com  / password123
# Admin: admin@hotel.com   / admin123
```

---

## HOW TO SWITCH TO REAL BACKEND LATER

```
1. Open src/services/api.js
2. Change line 4:  const USE_MOCK = false;
3. Make sure backend is running on http://localhost:8080
4. Done. Every screen connects to real API automatically.
```

---

## SCREENS SUMMARY

```
/              → HomePage       — search bar + popular cities
/login         → LoginPage      — email + password login
/register      → RegisterPage   — create new account
/hotels        → HotelListing   — grid of hotel cards, filter by location
/hotels/:id    → HotelDetail    — hotel info + list of rooms
/rooms/:id     → RoomDetail     — room info + Book button
/booking       → BookingForm    — date picker + summary + confirm  [LOGIN REQUIRED]
/booking/confirm → Confirm      — success screen with booking ID    [LOGIN REQUIRED]
/my-bookings   → MyBookings     — list of user's bookings + cancel  [LOGIN REQUIRED]
/profile       → Profile        — view + edit name, logout          [LOGIN REQUIRED]
/admin         → AdminPage      — manage hotels + view bookings     [ADMIN ONLY]
```
