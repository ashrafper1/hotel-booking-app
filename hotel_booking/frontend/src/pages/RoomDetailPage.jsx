import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRoomById } from '../services/api.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const RoomDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRoomById(id).then(setRoom).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!room) return <div className="container mx-auto px-4 py-8"><div className="alert alert-error">Room not found.</div></div>;

  const amenitiesList = Array.isArray(room.amenities) ? room.amenities : (room.amenities ? room.amenities.split(',') : []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl min-h-[70vh]">
      <button className="btn btn-ghost mb-6 pl-0 hover:bg-transparent" onClick={() => navigate(-1)}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-1"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
        Back to Details
      </button>

      <div className="card bg-base-100 shadow-xl border border-base-200 overflow-hidden">
        <div className="h-48 bg-primary/10 flex items-center justify-center border-b border-base-200">
           <span className="text-6xl uppercase opacity-20 font-black">{room.roomType?.charAt(0)}</span>
        </div>
        
        <div className="card-body p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4 border-b border-base-200 pb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-black text-base-content">{room.roomType}</h1>
                <div className={`badge font-bold py-3 px-3 uppercase text-[10px] tracking-widest ${room.availability ? 'badge-success text-success-content' : 'badge-error text-error-content'}`}>
                  {room.availability ? 'Available' : 'Not Available'}
                </div>
              </div>
              
              {room.hotel && (
                <div className="text-base-content/70 font-medium flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-primary"><path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" /></svg>
                  {room.hotel.name}, {room.hotel?.city}
                </div>
              )}
            </div>
            
            <div className="text-right bg-base-200 px-6 py-4 rounded-2xl w-full md:w-auto border border-base-300">
              <div className="text-3xl font-black text-primary">₹{room.price?.toLocaleString()}</div>
              <div className="text-sm font-bold text-base-content/50 uppercase tracking-widest mt-1">per night</div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-8 bg-base-200 p-4 rounded-xl border border-base-300">
            <div className="flex flex-col">
              <span className="text-xs uppercase font-bold text-base-content/50 mb-1">Room Type</span>
              <span className="font-semibold">{room.roomType}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs uppercase font-bold text-base-content/50 mb-1">Max Guests</span>
              <span className="font-semibold flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 opacity-50"><path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" /></svg>
                Up to {room.capacity}
              </span>
            </div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-lg font-bold mb-3">Room Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {amenitiesList.map(a => (
                <span key={a} className="badge badge-lg badge-outline py-3 px-4 font-semibold text-sm bg-base-200/50">
                  {a.trim()}
                </span>
              ))}
              {amenitiesList.length === 0 && <span className="opacity-50 italic">None listed</span>}
            </div>
          </div>
          
          <div className="card-actions">
            <button
              className="btn btn-primary w-full btn-lg shadow-md hover:-translate-y-0.5 transition-all"
              disabled={!room.availability}
              onClick={() => navigate(`/booking/${room.id}`, { state: { room, hotelName: room.hotel?.name } })}
            >
              {room.availability ? 'Book This Room' : 'Room Not Available'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetailPage;
