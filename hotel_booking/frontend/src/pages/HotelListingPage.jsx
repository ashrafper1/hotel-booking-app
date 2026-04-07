import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getHotels } from '../services/api.js';
import HotelCard from '../components/HotelCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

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
    <div className="container mx-auto px-4 py-12 max-w-7xl min-h-[80vh]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-base-200 pb-4">
        <div>
          <h2 className="text-3xl font-bold text-base-content mb-2">{location ? `Hotels in ${location}` : 'All Hotels'}</h2>
          <p className="text-base-content/60">{location ? `Showing results for "${location}"` : 'Explore our curated collection'}</p>
        </div>
        <div className="badge badge-primary badge-outline px-4 py-3 font-semibold text-sm">
          {hotels.length} properties found
        </div>
      </div>
      
      {error && (
        <div className="alert alert-error shadow-lg mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span>Error loading hotels: {error}</span>
        </div>
      )}
      
      {hotels.length === 0 && !error ? (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-base-200 rounded-3xl border border-base-300 border-dashed">
          <div className="text-6xl mb-4 opacity-50">🏨</div>
          <h3 className="text-xl font-bold mb-2">No hotels found</h3>
          <p className="text-base-content/60 max-w-md">We couldn't find any hotels matching your criteria{location ? ` in "${location}"` : ''}. Try adjusting your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {hotels.map((hotel, index) => <HotelCard key={hotel.id} hotel={hotel} index={index} />)}
        </div>
      )}
    </div>
  );
};

export default HotelListingPage;
