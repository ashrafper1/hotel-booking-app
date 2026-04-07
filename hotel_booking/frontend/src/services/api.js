import * as mockData from './mockData.js';

const USE_MOCK = false; // SET TO false WHEN BACKEND IS READY
const BASE_URL = 'http://localhost:8080/api';

const getToken = () => localStorage.getItem('token');

const authHeader = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
});

const delay = (ms) => new Promise(res => setTimeout(res, ms));

const handleResponse = async (res) => {
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    let errorMsg = json.message || "Request failed";
    if (json.data && typeof json.data === 'object' && !Array.isArray(json.data)) {
      const details = Object.entries(json.data).map(([field, msg]) => `${field}: ${msg}`).join(', ');
      if (details) errorMsg += ` (${details})`;
    }
    throw new Error(errorMsg);
  }
  return json.data !== undefined ? json.data : json;
};

// ── AUTH ─────────────────────────────────────────────────────────────

export const login = async (email, password) => {
  if (USE_MOCK) {
    await delay(500);
    if (email === 'lokesh@gmail.com' && password === 'password123') return mockData.mockLoginResponse;
    if (email === 'admin@hotel.com' && password === 'admin123') return { ...mockData.mockLoginResponse, userId: 2, name: 'Admin User', role: 'ADMIN' };
    throw new Error('Invalid email or password');
  }
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return handleResponse(res);
};

export const register = async (name, email, password, role = 'USER') => {
  if (USE_MOCK) {
    await delay(600);
    return { id: 99, name, email, role };
  }
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, role })
  });
  return handleResponse(res);
};

// ── HOTELS ───────────────────────────────────────────────────────────

export const getHotels = async (location = '') => {
  if (USE_MOCK) {
    await delay(400);
    if (!location) return mockData.mockHotels;
    return mockData.mockHotels.filter(h => h.location.toLowerCase().includes(location.toLowerCase()));
  }
  const url = location ? `${BASE_URL}/hotels/search?city=${encodeURIComponent(location)}` : `${BASE_URL}/hotels`;
  const res = await fetch(url);
  return handleResponse(res);
};

export const getHotelById = async (id) => {
  if (USE_MOCK) {
    await delay(300);
    const hotel = mockData.mockHotels.find(h => h.id === parseInt(id));
    if (!hotel) throw new Error('Hotel not found');
    return hotel;
  }
  const res = await fetch(`${BASE_URL}/hotels/${id}`);
  return handleResponse(res);
};

export const createHotel = async (hotelData) => {
  if (USE_MOCK) {
    await delay(500);
    return { id: Date.now(), ...hotelData };
  }
  const res = await fetch(`${BASE_URL}/hotels`, {
    method: 'POST', headers: authHeader(), body: JSON.stringify(hotelData)
  });
  return handleResponse(res);
};

export const updateHotel = async (id, hotelData) => {
  if (USE_MOCK) { await delay(400); return { id, ...hotelData }; }
  const res = await fetch(`${BASE_URL}/hotels/${id}`, {
    method: 'PUT', headers: authHeader(), body: JSON.stringify(hotelData)
  });
  return handleResponse(res);
};

export const deleteHotel = async (id) => {
  if (USE_MOCK) { await delay(300); return; }
  const res = await fetch(`${BASE_URL}/hotels/${id}`, {
    method: 'DELETE', headers: authHeader()
  });
  return handleResponse(res);
};

export const uploadHotelImages = async (hotelId, files) => {
  if (USE_MOCK) { await delay(500); return [{ id: Date.now(), url: '/mock.jpg' }]; }
  const formData = new FormData();
  for (let i = 0; i < files.length; i++) {
    formData.append('files', files[i]);
  }
  const res = await fetch(`${BASE_URL}/hotels/${hotelId}/images`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${getToken()}` }, // No Content-Type, let fetch set multipart boundary
    body: formData
  });
  return handleResponse(res);
};

export const getHotelImages = async (hotelId) => {
  if (USE_MOCK) { await delay(300); return []; }
  const res = await fetch(`${BASE_URL}/hotels/${hotelId}/images`);
  return handleResponse(res);
};

export const deleteHotelImage = async (imageId) => {
  if (USE_MOCK) { await delay(300); return; }
  const res = await fetch(`${BASE_URL}/hotels/images/${imageId}`, {
    method: 'DELETE', headers: authHeader()
  });
  return handleResponse(res);
};

// ── ROOMS ────────────────────────────────────────────────────────────

export const getRoomsByHotel = async (hotelId) => {
  if (USE_MOCK) {
    await delay(300);
    return mockData.mockRooms.filter(r => r.hotelId === parseInt(hotelId));
  }
  const res = await fetch(`${BASE_URL}/rooms/hotel/${hotelId}`);
  return handleResponse(res);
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
  return handleResponse(res);
};

export const createRoom = async (hotelId, roomData) => {
  if (USE_MOCK) { await delay(400); return { id: Date.now(), hotelId, ...roomData }; }
  const res = await fetch(`${BASE_URL}/rooms/hotel/${hotelId}`, {
    method: 'POST', headers: authHeader(), body: JSON.stringify(roomData)
  });
  return handleResponse(res);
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
    body: JSON.stringify({ roomId, checkInDate: checkIn, checkOutDate: checkOut })
  });
  return handleResponse(res);
};

export const getMyBookings = async () => {
  if (USE_MOCK) {
    await delay(400);
    return mockData.mockBookings;
  }
  const res = await fetch(`${BASE_URL}/bookings/my`, { headers: authHeader() });
  return handleResponse(res);
};

export const cancelBooking = async (id) => {
  if (USE_MOCK) {
    await delay(500);
    return { ...mockData.mockBookings[0], id, status: 'CANCELLED' };
  }
  const res = await fetch(`${BASE_URL}/bookings/${id}/cancel`, {
    method: 'PUT', headers: authHeader()
  });
  return handleResponse(res);
};

export const getAllBookings = async () => {
  if (USE_MOCK) { await delay(400); return mockData.mockBookings; }
  const res = await fetch(`${BASE_URL}/bookings`, { headers: authHeader() });
  return handleResponse(res);
};

// ── USERS ────────────────────────────────────────────────────────────

export const getMyProfile = async () => {
  if (USE_MOCK) {
    await delay(300);
    return mockData.mockUsers[0];
  }
  const res = await fetch(`${BASE_URL}/users/me`, { headers: authHeader() });
  return handleResponse(res);
};

export const updateProfile = async (name) => {
  if (USE_MOCK) {
    await delay(400);
    return { ...mockData.mockUsers[0], name };
  }
  const res = await fetch(`${BASE_URL}/users/me`, {
    method: 'PUT', headers: authHeader(), body: JSON.stringify({ name })
  });
  return handleResponse(res);
};
