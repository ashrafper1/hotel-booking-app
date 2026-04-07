import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

const BookingConfirmPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const booking = state?.booking;

  if (!booking) { navigate('/'); return null; }

  return (
    <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[70vh]">
      <div className="card w-full max-w-lg bg-base-100 shadow-2xl border border-success/20">
        <div className="card-body items-center text-center p-8">
          <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-success font-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
          </div>
          
          <h1 className="text-3xl font-black text-base-content mb-2">Booking Confirmed!</h1>
          <p className="text-base-content/70 mb-8">A confirmation has been sent to your email.</p>

          <div className="w-full bg-base-200 rounded-2xl p-6 mb-8 text-left shadow-inner border border-base-300">
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center border-b border-base-300 pb-2">
                <span className="text-base-content/60 font-medium">Booking ID</span>
                <span className="font-bold badge badge-ghost">#{booking.id}</span>
              </div>
              <div className="flex justify-between items-center border-b border-base-300 pb-2">
                <span className="text-base-content/60 font-medium">Hotel</span>
                <span className="font-bold text-right max-w-[60%]">{booking.room?.hotel?.name}</span>
              </div>
              <div className="flex justify-between items-center border-b border-base-300 pb-2">
                <span className="text-base-content/60 font-medium">Room Type</span>
                <span className="font-bold">{booking.room?.roomType}</span>
              </div>
              <div className="flex justify-between items-center border-b border-base-300 pb-2">
                <span className="text-base-content/60 font-medium">Check-in</span>
                <span className="font-bold">{booking.checkInDate}</span>
              </div>
              <div className="flex justify-between items-center border-b border-base-300 pb-2">
                <span className="text-base-content/60 font-medium">Check-out</span>
                <span className="font-bold">{booking.checkOutDate}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-base-content font-bold text-lg">Total Paid</span>
                <span className="font-black text-primary text-xl">₹{booking.totalPrice?.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <Link to="/my-bookings" className="btn btn-primary flex-1 shadow-md">View My Bookings</Link>
            <Link to="/" className="btn btn-outline flex-1">Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmPage;
