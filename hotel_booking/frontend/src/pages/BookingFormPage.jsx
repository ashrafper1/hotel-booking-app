import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { createBooking, getRoomById } from '../services/api.js';

const BookingFormPage = () => {
  const { state } = useLocation();
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(state?.room || null);
  const [hotelName, setHotelName] = useState(state?.hotelName || '');

  const today = new Date().toISOString().split('T')[0];
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!room);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!room && roomId) {
      setFetching(true);
      getRoomById(roomId)
        .then(data => {
            setRoom(data);
            if (data.hotel) setHotelName(data.hotel.name);
        })
        .catch(err => setError('Could not load room details: ' + err.message))
        .finally(() => setFetching(false));
    }
  }, [roomId, room]);

  if (fetching) return <div className="container mx-auto px-4 py-20 text-center"><span className="loading loading-spinner loading-lg text-primary"></span><p className="mt-4 text-base-content/60 font-medium tracking-wide">Securing your room details...</p></div>;

  if (!room && !fetching) {
    navigate('/hotels');
    return null;
  }

  const nights = checkIn && checkOut
    ? Math.max(0, Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)))
    : 0;
  const total = nights * (room.price || 0);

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
    <div className="container mx-auto px-4 py-8 max-w-4xl min-h-[70vh]">
      <button className="btn btn-ghost mb-6 pl-0 hover:bg-transparent" onClick={() => navigate(-1)}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-1"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
        Back to Details
      </button>

      <h1 className="text-3xl font-black mb-8 text-base-content">Complete your booking</h1>

      {error && (
        <div className="alert alert-error mb-6 shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span>{error}</span>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="card bg-base-100 shadow-xl border border-base-200">
            <div className="card-body">
              <h2 className="card-title text-xl mb-4 border-b border-base-200 pb-2">Your Stay Details</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label"><span className="label-text font-bold">Check-in Date</span></label>
                    <input type="date" value={checkIn} min={today}
                      onChange={e => setCheckIn(e.target.value)} required className="input input-bordered w-full" />
                  </div>
                  <div className="form-control">
                    <label className="label"><span className="label-text font-bold">Check-out Date</span></label>
                    <input type="date" value={checkOut} min={checkIn || today}
                      onChange={e => setCheckOut(e.target.value)} required className="input input-bordered w-full" />
                  </div>
                </div>

                <div className="bg-info/10 text-info text-sm p-4 rounded-xl flex gap-3 mt-4 items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mt-0.5 shrink-0"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" /></svg>
                  <p>Flexible cancellation available up to 48 hours before check-in. No prepayment required today.</p>
                </div>

                <div className="card-actions mt-4 pt-4 border-t border-base-200">
                  <button type="submit" className="btn btn-primary w-full btn-lg relative shadow-md" disabled={loading}>
                    {loading && <span className="loading loading-spinner absolute left-4"></span>}
                    Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="md:col-span-1">
          <div className="card bg-base-200 border border-base-300 shadow-lg sticky top-24">
            <div className="card-body">
              <h3 className="card-title text-base justify-between text-base-content/70 uppercase text-sm tracking-wider border-b border-base-300 pb-2">
                Booking Summary
              </h3>
              
              <div className="py-2 space-y-4 text-sm font-medium">
                <div className="flex justify-between items-center py-2 border-b border-base-200">
                <span className="text-base-content/60 text-sm">Hotel</span>
                <span className="font-bold text-sm">{state?.hotelName || room?.hotel?.name || "N/A"}</span>
              </div>
                <div className="flex justify-between">
                  <span className="text-base-content/60">Room Type</span>
                  <span className="text-right">{room.roomType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-base-content/60">Price/Night</span>
                  <span className="text-right">₹{room.price?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-base-content/60">Nights</span>
                  <span className="text-right">{nights || '-'}</span>
                </div>
              </div>
              
              <div className="divider my-0"></div>
              
              <div className="flex items-center justify-between pt-2">
                <span className="font-bold text-lg">Total</span>
                <span className="text-2xl font-black text-primary">₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingFormPage;
