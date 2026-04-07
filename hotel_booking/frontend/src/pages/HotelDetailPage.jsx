import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHotelById, getRoomsByHotel } from '../services/api.js';
import RoomCard from '../components/RoomCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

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
  if (error) return <div className="container mx-auto px-4 py-8"><div className="alert alert-error">{error}</div></div>;

  const amenitiesList = Array.isArray(hotel.amenities) ? hotel.amenities : (hotel.amenities ? hotel.amenities.split(',') : []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <button className="btn btn-ghost mb-6 pl-0 hover:bg-transparent" onClick={() => navigate(-1)}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-1"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
        Back
      </button>
      
      {/* Hero section */}
      <div className="w-full h-64 md:h-96 rounded-3xl bg-primary/10 mb-8 relative overflow-hidden flex items-center justify-center border border-base-200 shadow-sm">
        {hotel.images && hotel.images.length > 0 ? (
          <img 
            src={`http://localhost:8080${hotel.images[0].imageUrl}`} 
            alt={hotel.name} 
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-9xl font-black text-primary opacity-20 uppercase">{hotel.name.charAt(0)}</span>
        )}
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-base-content mb-2">{hotel.name}</h1>
              <div className="flex items-center text-base-content/70 font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mr-1 text-primary"><path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" /></svg>
                {hotel.city}, {hotel.address}
              </div>
            </div>
            <div className="badge badge-warning badge-lg gap-1 font-bold p-4 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" /></svg>
              {hotel.rating || 'N/A'}
            </div>
          </div>
          
          <div className="prose prose-base text-base-content/80">
            <p>{hotel.description}</p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-3 border-b border-base-200 pb-2">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {amenitiesList.map(a => (
                <div key={a} className="badge badge-lg badge-outline py-3 px-4 font-semibold text-sm bg-base-200/50">
                  {a.trim()}
                </div>
              ))}
            </div>
          </div>

          {hotel.images && hotel.images.length > 1 && (
            <div>
              <h3 className="text-xl font-bold mb-3 border-b border-base-200 pb-2">Gallery</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {hotel.images.map((img, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-base-200 hover:shadow-lg transition-all cursor-pointer">
                    <img 
                      src={`http://localhost:8080${img.imageUrl}`} 
                      alt={`Gallery ${i}`} 
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      onClick={() => window.open(`http://localhost:8080${img.imageUrl}`, '_blank')}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-base-200 rounded-3xl p-6 shadow-xl border border-base-300">
            <h3 className="text-xl font-bold mb-4">Reserve a Room</h3>
            <p className="text-sm text-base-content/70 mb-4">Select a room below to proceed with your booking.</p>
            <div className="bg-base-100 rounded-xl p-4 text-center border dashed border-base-300">
              <span className="text-2xl font-bold text-primary">₹{(hotel.pricePerNight || 3500).toLocaleString()}</span>
              <span className="text-sm text-base-content/60"> / night starting</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-16">
        <h3 className="text-2xl font-bold mb-6 flex items-center justify-between border-b border-base-200 pb-2">
          Available Rooms
          <div className="badge badge-neutral">{rooms.length}</div>
        </h3>
        {rooms.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 bg-base-200 rounded-2xl border border-dashed border-base-300">
             <span className="text-4xl mb-4">🚪</span>
             <p className="text-base-content/60 font-medium">No rooms available at the moment.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {rooms.map(room => <RoomCard key={room.id} room={{...room, hotelName: hotel.name}} hotelId={id} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default HotelDetailPage;
