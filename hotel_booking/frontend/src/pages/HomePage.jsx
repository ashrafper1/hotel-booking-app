import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHotels } from '../services/api.js';
import HotelCard from '../components/HotelCard.jsx';

const CITIES = [
  { name: 'Mumbai', emoji: '🌊' },
  { name: 'Delhi', emoji: '🏛' },
  { name: 'Bangalore', emoji: '🌿' },
  { name: 'Hyderabad', emoji: '💎' },
  { name: 'Chennai', emoji: '🎭' },
  { name: 'Jaipur', emoji: '🏰' },
];

const HomePage = () => {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [recentHotels, setRecentHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const data = await getHotels();
        // Sort by ID descending to get most recent
        if (Array.isArray(data)) {
          const sorted = [...data].sort((a, b) => b.id - a.id).slice(0, 4);
          setRecentHotels(sorted);
        }
      } catch (err) {
        console.error('Failed to fetch recent hotels:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecent();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/hotels?location=${location}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
  };

  return (
    <div className="bg-base-100 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary/10 overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-48">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary/20 blur-3xl opacity-50 mix-blend-multiply"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-secondary/20 blur-3xl opacity-50 mix-blend-multiply"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <p className="text-secondary font-bold tracking-widest uppercase mb-4 text-sm mt-4">Discover extraordinary stays</p>
          <h1 className="text-5xl md:text-7xl font-black text-base-content mb-6 tracking-tight">
            Find your <br/>
            <span className="text-primary italic">perfect escape</span>
          </h1>
          <p className="text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto mb-12">
            Handpicked hotels across India's most beautiful destinations.
          </p>

          {/* Search Card */}
          <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-24 w-full px-4 max-w-5xl z-20">
            <form onSubmit={handleSearch} className="bg-base-100 p-6 rounded-3xl shadow-xl border border-base-200 flex flex-col md:flex-row items-center gap-4">
              <div className="form-control w-full">
                <label className="label py-1"><span className="label-text font-bold text-xs uppercase text-base-content/60">Destination</span></label>
                <input type="text" value={location} onChange={e => setLocation(e.target.value)} placeholder="Where are you going?" className="input input-ghost w-full font-semibold px-2 focus:bg-base-200 translation-colors" />
              </div>
              <div className="hidden md:block w-px h-12 bg-base-300"></div>
              <div className="form-control w-full">
                <label className="label py-1"><span className="label-text font-bold text-xs uppercase text-base-content/60">Check In</span></label>
                <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} min={new Date().toISOString().split('T')[0]} className="input input-ghost w-full font-semibold px-2 focus:bg-base-200" />
              </div>
              <div className="hidden md:block w-px h-12 bg-base-300"></div>
              <div className="form-control w-full">
                <label className="label py-1"><span className="label-text font-bold text-xs uppercase text-base-content/60">Check Out</span></label>
                <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} min={checkIn || new Date().toISOString().split('T')[0]} className="input input-ghost w-full font-semibold px-2 focus:bg-base-200" />
              </div>
              <div className="hidden md:block w-px h-12 bg-base-300"></div>
              <div className="form-control w-full">
                <label className="label py-1"><span className="label-text font-bold text-xs uppercase text-base-content/60">Guests</span></label>
                <select value={guests} onChange={e => setGuests(e.target.value)} className="select select-ghost w-full font-semibold px-2 focus:bg-base-200">
                  {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
                </select>
              </div>
              <button type="submit" className="btn btn-primary btn-lg rounded-full w-full md:w-auto px-8 md:ml-4 shadow-primary/30 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-36 mb-24">
        {/* Popular Destinations */}
        <div className="mb-20">
          <div className="text-center md:text-left mb-10">
            <h2 className="text-3xl font-bold text-base-content mb-2">Popular destinations</h2>
            <p className="text-base-content/60">Explore our most loved cities across India</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CITIES.map(city => (
              <div 
                key={city.name} 
                onClick={() => navigate(`/hotels?location=${city.name}`)}
                className="card bg-base-200 hover:bg-primary hover:text-primary-content hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer shadow-sm group"
              >
                <div className="card-body p-6 flex flex-col items-center justify-center text-center gap-2">
                  <div className="text-4xl mb-1 group-hover:scale-110 transition-transform">{city.emoji}</div>
                  <span className="font-bold">{city.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Added Section */}
        {!loading && recentHotels.length > 0 && (
          <div className="mb-20">
            <div className="flex justify-between items-end mb-10">
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold text-base-content mb-2">Recently Added</h2>
                <p className="text-base-content/60">Be the first to stay at our newest properties</p>
              </div>
              <button 
                onClick={() => navigate('/hotels')}
                className="btn btn-ghost text-primary hover:bg-primary/10 transition-colors hidden md:flex items-center gap-2"
              >
                View all hotels
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentHotels.map((hotel, index) => (
                <HotelCard key={hotel.id} hotel={hotel} index={index} />
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 py-10 border-t border-base-200">
          {[
            { icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>, title: 'Curated hotels', desc: 'Every property hand-selected for quality and experience' },
            { icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, title: 'Best prices', desc: 'Transparent pricing with no hidden fees or surprises' },
            { icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, title: 'Easy booking', desc: 'Book in minutes, cancel anytime with full flexibility' },
          ].map(f => (
            <div key={f.title} className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-2">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-base-content">{f.title}</h3>
              <p className="text-base-content/70">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
