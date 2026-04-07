import React from 'react';
import { useNavigate } from 'react-router-dom';

const RoomCard = ({ room }) => {
  const navigate = useNavigate();
  const amenitiesList = Array.isArray(room.amenities) ? room.amenities : (room.amenities ? room.amenities.split(',') : []);

  return (
    <div className={`card w-full shadow-lg border ${!room.availability ? 'bg-base-200 border-base-300 opacity-80' : 'bg-base-100 border-base-200 hover:shadow-xl hover:-translate-y-1'} transition-all duration-300`}>
      <div className="card-body p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h2 className="card-title text-xl font-bold mb-1 group-hover:text-primary transition-colors">{room.roomType}</h2>
            <div className="text-sm font-medium text-base-content/60 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" /></svg>
              Up to {room.capacity} guests
            </div>
          </div>
          <div className="text-right">
             <div className="text-xl font-black text-primary">₹{room.price?.toLocaleString()}</div>
             <div className="text-xs text-base-content/50 uppercase font-bold tracking-wider">per night</div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1 my-3 flex-grow">
          {amenitiesList.slice(0, 4).map(a => (
            <div key={a} className="badge badge-sm badge-accent badge-outline bg-accent/5 font-semibold py-2 px-2">
              {a.trim()}
            </div>
          ))}
          {amenitiesList.length > 4 && <div className="badge badge-sm badge-ghost py-2">+{amenitiesList.length - 4}</div>}
        </div>
        
        <div className="flex bg-base-200/50 p-3 -mx-5 -mb-5 mt-2 rounded-b-2xl border-t border-base-200 items-center justify-between">
            <span className={`badge font-bold ${room.availability ? 'badge-success text-success-content' : 'badge-error text-error-content'}`}>
              {room.availability ? 'Available' : 'Booked'}
            </span>
            <button
              className="btn btn-primary btn-sm px-6 rounded-full shadow-sm"
              disabled={!room.availability}
              onClick={(e) => { e.stopPropagation(); room.availability && navigate(`/rooms/${room.id}`, { state: { hotelName: room.hotelName } }); }}
            >
              {room.availability ? 'Select' : 'Unavailable'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
