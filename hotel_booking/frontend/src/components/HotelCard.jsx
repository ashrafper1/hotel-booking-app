import React from 'react';
import { useNavigate } from 'react-router-dom';

const HotelCard = ({ hotel, index = 0 }) => {
  const navigate = useNavigate();
  const amenitiesList = Array.isArray(hotel.amenities) ? hotel.amenities.slice(0, 3) : (hotel.amenities ? hotel.amenities.split(',').slice(0, 3) : []);
  const minPrice = hotel.pricePerNight || 3500; // Updated fallback if backend provides price later

  return (
    <div 
      className="card card-compact w-full bg-base-100 shadow-xl cursor-pointer hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 border border-base-200"
      onClick={() => navigate(`/hotels/${hotel.id}`)}
    >
      <figure className="h-48 bg-base-200 relative overflow-hidden flex items-center justify-center">
         {hotel.images && hotel.images.length > 0 ? (
           <img 
             src={`http://localhost:8080${hotel.images[0].imageUrl}`} 
             alt={hotel.name} 
             className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
           />
         ) : (
           <>
             <div className="absolute inset-0 bg-primary opacity-10"></div>
             <span className="text-6xl font-black text-primary opacity-20 uppercase tracking-widest">{hotel.name.charAt(0)}</span>
           </>
         )}
         <div className="absolute top-3 right-3 badge badge-warning gap-1 font-bold shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3"><path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" /></svg>
            {hotel.rating || 'N/A'}
         </div>
      </figure>
      
      <div className="card-body">
        <div className="flex justify-between items-start gap-2">
          <h2 className="card-title text-base-content text-lg leading-tight font-bold group-hover:text-primary transition-colors">
            {hotel.name}
          </h2>
          <div className="badge badge-error badge-outline text-xs font-semibold px-2 py-3 rounded-md whitespace-nowrap bg-error/5 border-error/20">
            ₹{minPrice.toLocaleString()}
          </div>
        </div>
        
        <div className="text-xs text-base-content/60 flex items-center gap-1 font-medium -mt-1 mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-primary"><path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" /></svg>
          {hotel.city}, {hotel.address}
        </div>
        
        <p className="text-sm text-base-content/70 line-clamp-2 mt-1 min-h-[2.5rem]">
          {hotel.description || 'Welcome to this beautiful hotel.'}
        </p>
        
        <div className="flex flex-wrap gap-1 mt-3 h-[28px] overflow-hidden">
          {amenitiesList.map(a => (
            <span key={a} className="badge badge-accent badge-outline text-[10px] uppercase font-bold py-2 bg-accent/5">
              {a.trim()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
