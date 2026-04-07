import React, { useState, useEffect } from 'react';
import { getHotels, createHotel, deleteHotel, getAllBookings, getRoomsByHotel, createRoom, getHotelImages, uploadHotelImages, deleteHotelImage } from '../services/api.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  LayoutDashboard, PlusCircle, BedDouble, CalendarDays, LogOut, Download, Filter,
  TrendingUp, TrendingDown, Users, CreditCard, Building, Search, MoreHorizontal, Image as ImageIcon, X
} from 'lucide-react';

const chartData = [
  { name: 'Jan', value: 30000 },
  { name: 'Feb', value: 45000 },
  { name: 'Mar', value: 42000 },
  { name: 'Apr', value: 65000 },
  { name: 'May', value: 58000 },
  { name: 'Jun', value: 85000 },
];

const StatCard = ({ title, value, trend, isPositive, icon: Icon, iconBg, iconColor }) => (
  <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between">
    <div className="flex justify-between items-start mb-2">
      <div>
        <p className="text-slate-500 text-xs font-semibold mb-1">{title}</p>
        <h3 className="text-2xl font-black text-slate-800">{value}</h3>
      </div>
      <div className={`p-2 rounded-full ${iconBg} ${iconColor}`}>
        <Icon size={20} />
      </div>
    </div>
    <div className="flex items-center text-xs mt-2">
      {isPositive ? <TrendingUp size={14} className="text-emerald-500 mr-1" /> : <TrendingDown size={14} className="text-rose-500 mr-1" />}
      <span className={isPositive ? "text-emerald-500 font-semibold" : "text-rose-500 font-semibold"}>{trend}</span>
      <span className="text-slate-400 ml-1">vs last month</span>
    </div>
  </div>
);

const AdminPage = () => {
  const [activeMenu, setActiveMenu] = useState('overview');
  const [hotels, setHotels] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newHotel, setNewHotel] = useState({ name: '', city: '', address: '', description: '', amenities: '', rating: 4.0, checkInTime: '14:00', checkOutTime: '11:00', files: [] });
  const [msg, setMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  // Room and Image management state
  const [selectedHotelId, setSelectedHotelId] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null); // 'rooms' or 'images'
  const [hotelRooms, setHotelRooms] = useState([]);
  const [hotelImages, setHotelImages] = useState([]);
  const [newRoom, setNewRoom] = useState({ roomType: '', price: 0, capacity: 1 });
  const [roomMsg, setRoomMsg] = useState('');
  const [uploading, setUploading] = useState(false);
  
  const { logoutUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const [h, b] = await Promise.all([getHotels(), getAllBookings()]);
        setHotels(h); setBookings(b);
      } catch (err) {
        console.error("Failed to load admin data", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);

  const handleAddHotel = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const payload = { 
        name: newHotel.name,
        city: newHotel.city,
        address: newHotel.address,
        description: newHotel.description,
        rating: parseFloat(newHotel.rating),
        checkInTime: newHotel.checkInTime,
        checkOutTime: newHotel.checkOutTime,
        amenities: newHotel.amenities ? newHotel.amenities.split(',').map(s => s.trim()).filter(Boolean) : []
      };
      
      const h = await createHotel(payload);
      
      if (newHotel.files && newHotel.files.length > 0) {
        await uploadHotelImages(h.id, newHotel.files);
      }
      
      setHotels([...hotels, h]);
      setNewHotel({ name: '', city: '', address: '', description: '', amenities: '', rating: 4.0, checkInTime: '14:00', checkOutTime: '11:00', files: [] });
      setMsg('Hotel added successfully!');
      setActiveMenu('overview');
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to add hotel');
    }
  };

  const handleDeleteHotel = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hotel?')) return;
    await deleteHotel(id);
    setHotels(hotels.filter(h => h.id !== id));
  };

  const handleManageRooms = async (hotelId) => {
    setSelectedHotelId(hotelId);
    setSelectedAction('rooms');
    setRoomMsg('');
    setErrorMsg('');
    try {
       const res = await getRoomsByHotel(hotelId);
       setHotelRooms(res);
    } catch (err) {
       console.error("Failed to load rooms", err);
       setHotelRooms([]);
    }
  };

  const handleManageImages = async (hotelId) => {
    setSelectedHotelId(hotelId);
    setSelectedAction('images');
    setRoomMsg('');
    setErrorMsg('');
    try {
       const res = await getHotelImages(hotelId);
       setHotelImages(res);
    } catch (err) {
       console.error("Failed to load images", err);
       setHotelImages([]);
    }
  };

  const handleUploadImages = async (e) => {
     if (!e.target.files.length) return;
     setUploading(true);
     setErrorMsg('');
     try {
       const res = await uploadHotelImages(selectedHotelId, e.target.files);
       setHotelImages([...hotelImages, ...res]);
       setRoomMsg('Images uploaded successfully!');
       setTimeout(() => setRoomMsg(''), 3000);
     } catch(err) {
       setErrorMsg(err.message || 'Failed to upload images');
     } finally {
       setUploading(false);
       e.target.value = '';
     }
  };

  const handleDeleteImage = async (imageId) => {
     if (!window.confirm('Delete this image?')) return;
     try {
        await deleteHotelImage(imageId);
        setHotelImages(hotelImages.filter(img => img.id !== imageId));
     } catch(err) {
        setErrorMsg(err.message || 'Failed to delete image');
     }
  };

  const handleAddRoom = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...newRoom,
        price: parseFloat(newRoom.price),
        capacity: parseInt(newRoom.capacity)
      };
      const r = await createRoom(selectedHotelId, payload);
      setHotelRooms([...hotelRooms, r]);
      setNewRoom({ roomType: '', price: 0, capacity: 1 });
      setRoomMsg('Room added successfully!');
      setTimeout(() => setRoomMsg(''), 3000);
    } catch(err) {
      setErrorMsg(err.message || 'Failed to add room');
    }
  };

  const handleExitAdmin = () => {
    logoutUser();
    navigate('/');
  };

  if (loading) return <LoadingSpinner text="Loading Admin Dashboard..." />;

  // --- SUBVIEWS ---

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Dashboard Overview</h1>
          <p className="text-sm text-slate-500">Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <div className="flex gap-3 mt-4 md:mt-0">
          <button className="btn btn-outline btn-sm shadow-sm bg-white border-slate-200 text-slate-700 hover:bg-slate-50 font-bold">
            <Download size={16} /> Export Data
          </button>
          <button className="btn btn-primary btn-sm text-white shadow-sm font-bold">
            <Filter size={16} /> Filter Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Bookings" value={bookings.length.toString()} trend="+12.5%" isPositive={true} icon={TrendingUp} iconBg="bg-blue-50" iconColor="text-blue-500" />
        <StatCard title="Active Guests" value={(bookings.length * 2).toString()} trend="+8%" isPositive={true} icon={Users} iconBg="bg-indigo-50" iconColor="text-indigo-500" />
        <StatCard title="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} trend="+24%" isPositive={true} icon={CreditCard} iconBg="bg-emerald-50" iconColor="text-emerald-500" />
        <StatCard title="Average Occupancy" value="88.2%" trend="-2.1%" isPositive={false} icon={Building} iconBg="bg-sky-50" iconColor="text-sky-500" />
      </div>

      {/* Middle Section: Chart & Action Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-1">Revenue Analysis</h3>
          <p className="text-xs text-slate-500 mb-6">Monthly revenue growth and performance trends for 2024.</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(val) => `₹${val / 1000}k`} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={{ stroke: '#3b82f6', strokeWidth: 2, fill: '#ffffff', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <div className="p-3 bg-blue-50 text-blue-500 rounded-lg mb-4"><Building size={24} /></div>
            <h4 className="font-bold text-slate-800 mb-1">Register Hotel</h4>
            <p className="text-xs text-slate-500 mb-6">Add a new property to the Hotelio network.</p>
            <button onClick={() => setActiveMenu('add-hotel')} className="btn btn-outline btn-sm w-full border-slate-200 text-slate-700 font-bold hover:bg-slate-50 rounded-lg">
              <PlusCircle size={16} /> Add Hotel
            </button>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <div className="p-3 bg-indigo-50 text-indigo-500 rounded-lg mb-4"><BedDouble size={24} /></div>
            <h4 className="font-bold text-slate-800 mb-1">Configure Rooms</h4>
            <p className="text-xs text-slate-500 mb-6">Define room types, pricing, and amenities.</p>
            <button onClick={() => setActiveMenu('manage-rooms')} className="btn btn-outline btn-sm w-full border-slate-200 text-slate-700 font-bold hover:bg-slate-50 rounded-lg">
              <PlusCircle size={16} /> Add Rooms
            </button>
          </div>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">Recent Bookings</h3>
            <p className="text-xs text-slate-500">Review and manage the latest guest reservations across all hotels.</p>
          </div>
          <div className="relative mt-4 md:mt-0 w-full md:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
            <input type="text" placeholder="Search bookings..." className="input input-sm input-bordered w-full pl-9 bg-slate-50 focus:bg-white" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="table w-full text-sm">
            <thead className="text-slate-500 border-b border-slate-200 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="font-semibold px-2 py-3">ID</th>
                <th className="font-semibold px-2 py-3">Guest</th>
                <th className="font-semibold px-2 py-3">Hotel Property</th>
                <th className="font-semibold px-2 py-3">Dates</th>
                <th className="font-semibold px-2 py-3">Status</th>
                <th className="font-semibold px-2 py-3">Amount</th>
                <th className="font-semibold px-2 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.slice(0, 5).map((b, i) => (
                <tr key={b.id || i} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="px-2 py-4 font-semibold text-blue-500">BK-720{i + 1}</td>
                  <td className="px-2 py-4 font-semibold text-slate-700">{b.user?.name || 'Guest'}</td>
                  <td className="px-2 py-4 text-slate-600">{b.room?.hotel?.name || 'Hotel'}</td>
                  <td className="px-2 py-4 text-slate-500 text-xs">{b.checkIn} to {b.checkOut}</td>
                  <td className="px-2 py-4">
                    <span className={`px-2.5 py-1 text-[10px] uppercase font-bold rounded-full ${
                      b.status === 'CONFIRMED' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>{b.status || 'CONFIRMED'}</span>
                  </td>
                  <td className="px-2 py-4 font-bold text-slate-800">₹{b.totalPrice?.toLocaleString() || 0}</td>
                  <td className="px-2 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-800"><MoreHorizontal size={18} /></button>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && <tr><td colSpan="7" className="text-center py-8 text-slate-400">No bookings to display</td></tr>}
            </tbody>
          </table>
          <div className="flex justify-between items-center mt-4 text-xs text-slate-500">
            <span>Showing {Math.min(5, bookings.length)} of {bookings.length} bookings</span>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 border border-slate-200 rounded text-slate-400 cursor-not-allowed font-medium">Previous</button>
              <button className="px-3 py-1.5 border border-slate-200 rounded text-slate-800 hover:bg-slate-50 font-medium">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAddHotel = () => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 max-w-2xl mx-auto">
      <h3 className="text-xl font-bold text-slate-800 mb-1">Add New Hotel</h3>
      <p className="text-sm text-slate-500 mb-6">Enter property details below to register it on the network.</p>
      
      {msg && <div className="p-3 mb-4 text-sm font-semibold text-emerald-700 bg-emerald-100 rounded-lg">{msg}</div>}
      {errorMsg && <div className="p-3 mb-4 text-sm font-semibold text-rose-700 bg-rose-100 rounded-lg flex items-center"><LogOut size={16} className="mr-2" /> {errorMsg}</div>}
      
      <form className="flex flex-col gap-4" onSubmit={handleAddHotel}>
        <div className="grid grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label py-1"><span className="label-text font-bold text-slate-700">Hotel Name</span></label>
            <input className="input input-bordered focus:input-primary bg-white text-slate-900 w-full" placeholder="The Grand Palace" value={newHotel.name} onChange={e => setNewHotel({...newHotel, name: e.target.value})} required />
          </div>
          <div className="form-control">
            <label className="label py-1"><span className="label-text font-bold text-slate-700">City</span></label>
            <input className="input input-bordered focus:input-primary bg-white text-slate-900 w-full" placeholder="Mumbai" value={newHotel.city} onChange={e => setNewHotel({...newHotel, city: e.target.value})} required />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-control hover-focus-ring group">
            <label className="label py-1"><span className="label-text font-bold text-slate-700">Check-In Time</span></label>
            <input type="time" value={newHotel.checkInTime} onChange={e => setNewHotel({...newHotel, checkInTime: e.target.value})} className="input input-bordered focus:input-primary bg-white text-slate-900 w-full font-medium" />
          </div>
          <div className="form-control hover-focus-ring group">
            <label className="label py-1"><span className="label-text font-bold text-slate-700">Check-Out Time</span></label>
            <input type="time" value={newHotel.checkOutTime} onChange={e => setNewHotel({...newHotel, checkOutTime: e.target.value})} className="input input-bordered focus:input-primary bg-white text-slate-900 w-full font-medium" />
          </div>
        </div>
        <div className="form-control">
          <label className="label py-1"><span className="label-text font-bold text-slate-700">Address</span></label>
          <input className="input input-bordered focus:input-primary bg-white text-slate-900 w-full" placeholder="123 Coastal Road, Bandra" value={newHotel.address} onChange={e => setNewHotel({...newHotel, address: e.target.value})} required />
        </div>
        <div className="form-control">
          <label className="label py-1"><span className="label-text font-bold text-slate-700">Amenities</span></label>
          <input className="input input-bordered focus:input-primary bg-white text-slate-900 w-full" placeholder="WiFi, Swimming Pool, Gym" value={newHotel.amenities} onChange={e => setNewHotel({...newHotel, amenities: e.target.value})} />
        </div>
        <div className="form-control">
          <label className="label py-1"><span className="label-text font-bold text-slate-700">Rating</span></label>
          <input className="input input-bordered focus:input-primary bg-white text-slate-900 w-full" type="number" step="0.1" min="0" max="5" value={newHotel.rating} onChange={e => setNewHotel({...newHotel, rating: e.target.value})} />
        </div>
        <div className="form-control">
          <label className="label py-1"><span className="label-text font-bold text-slate-700">Description</span></label>
          <textarea className="textarea textarea-bordered focus:textarea-primary bg-white text-slate-900 w-full" placeholder="Property overview..." value={newHotel.description} onChange={e => setNewHotel({...newHotel, description: e.target.value})} rows="3" />
        </div>
        <div className="form-control border-t border-slate-100 pt-4 mt-2">
          <label className="label py-1"><span className="label-text font-bold text-slate-700">Upload Property Images</span></label>
           <input type="file" multiple accept="image/*" onChange={e => setNewHotel({...newHotel, files: e.target.files})} className="file-input file-input-bordered file-input-sm w-full max-w-xs focus:file-input-primary bg-slate-50" />
           <p className="text-xs text-slate-400 mt-1">Select one or more images to showcase the hotel.</p>
        </div>
        <div className="pt-4 flex gap-3">
          <button type="submit" className="btn btn-primary font-bold px-8">Save Property</button>
          <button type="button" onClick={() => setActiveMenu('overview')} className="btn btn-ghost text-slate-500">Cancel</button>
        </div>
      </form>
    </div>
  );

  const renderManageRooms = () => {
    if (selectedHotelId && selectedAction === 'rooms') {
      const activeHotel = hotels.find(h => h.id === selectedHotelId);
      return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 max-w-2xl mx-auto">
          <div className="flex justify-between mb-4">
             <div>
               <h3 className="text-xl font-bold text-slate-800 mb-1">Rooms for {activeHotel?.name}</h3>
               <p className="text-sm text-slate-500">Manage pricing, types, and capacities.</p>
             </div>
             <button onClick={() => { setSelectedHotelId(null); setSelectedAction(null); }} className="btn btn-outline btn-sm text-slate-600">Back</button>
          </div>
          
          {roomMsg && <div className="p-3 mb-4 text-sm font-semibold text-emerald-700 bg-emerald-100 rounded-lg">{roomMsg}</div>}
          {errorMsg && <div className="p-3 mb-4 text-sm font-semibold text-rose-700 bg-rose-100 rounded-lg flex items-center"><LogOut size={16} className="mr-2" /> {errorMsg}</div>}
          
          <div className="mb-6">
            <h4 className="font-bold text-slate-700 mb-2">Existing Rooms</h4>
            <div className="overflow-x-auto border border-slate-100 rounded-lg">
              <table className="table table-sm">
                 <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider"><tr><th className="py-2 pl-4">Type</th><th className="py-2">Price/Night</th><th className="py-2">Capacity</th></tr></thead>
                 <tbody>
                   {hotelRooms.map(r => (
                     <tr key={r.id}>
                       <td className="font-bold pl-4 text-slate-800">{r.roomType}</td>
                       <td className="text-emerald-600 font-bold">₹{r.price}</td>
                       <td className="text-slate-700 font-semibold">{r.capacity} Guests</td>
                     </tr>
                   ))}
                   {hotelRooms.length === 0 && <tr><td colSpan="3" className="text-center py-4 text-slate-400">No rooms configured yet.</td></tr>}
                 </tbody>
              </table>
            </div>
          </div>

          <h4 className="font-bold text-slate-700 mb-2">Add New Room</h4>
          <form className="flex flex-col gap-4" onSubmit={handleAddRoom}>
            <div className="form-control">
              <label className="label py-1"><span className="label-text font-bold text-slate-700">Room Type</span></label>
              <input className="input input-bordered input-sm focus:input-primary bg-white text-slate-900 w-full" placeholder="Deluxe Ocean View" value={newRoom.roomType} onChange={e => setNewRoom({...newRoom, roomType: e.target.value})} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label py-1"><span className="label-text font-bold text-slate-700">Price per night (₹)</span></label>
                <input type="number" min="1" className="input input-bordered input-sm focus:input-primary bg-white text-slate-900 w-full" value={newRoom.price} onChange={e => setNewRoom({...newRoom, price: e.target.value})} required />
              </div>
              <div className="form-control">
                <label className="label py-1"><span className="label-text font-bold text-slate-700">Capacity</span></label>
                <input type="number" min="1" className="input input-bordered input-sm focus:input-primary bg-white text-slate-900 w-full" value={newRoom.capacity} onChange={e => setNewRoom({...newRoom, capacity: e.target.value})} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-sm mt-2 w-32 font-bold">Save Room</button>
          </form>
        </div>
      );
    }
    
    if (selectedHotelId && selectedAction === 'images') {
      const activeHotel = hotels.find(h => h.id === selectedHotelId);
      return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 max-w-3xl mx-auto">
          <div className="flex justify-between mb-4">
             <div>
               <h3 className="text-xl font-bold text-slate-800 mb-1">Images for {activeHotel?.name}</h3>
               <p className="text-sm text-slate-500">Upload and manage hotel gallery photos.</p>
             </div>
             <button onClick={() => { setSelectedHotelId(null); setSelectedAction(null); }} className="btn btn-outline btn-sm text-slate-600">Back</button>
          </div>
          
          {roomMsg && <div className="p-3 mb-4 text-sm font-semibold text-emerald-700 bg-emerald-100 rounded-lg">{roomMsg}</div>}
          {errorMsg && <div className="p-3 mb-4 text-sm font-semibold text-rose-700 bg-rose-100 rounded-lg flex items-center"><LogOut size={16} className="mr-2" /> {errorMsg}</div>}
          
          <div className="mb-6 bg-slate-50 p-6 rounded-lg border border-slate-200 border-dashed text-center">
             <ImageIcon className="mx-auto text-slate-400 mb-2" size={32} />
             <h4 className="font-bold text-slate-700 mb-2">Upload New Photos</h4>
             <input type="file" multiple accept="image/*" onChange={handleUploadImages} className="file-input file-input-bordered file-input-sm w-full max-w-xs focus:file-input-primary" disabled={uploading} />
             {uploading && <div className="mt-2 text-xs text-primary font-bold animate-pulse">Uploading files...</div>}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {hotelImages.map(img => (
               <div key={img.id} className="relative group rounded-lg overflow-hidden border border-slate-200 shadow-sm aspect-video">
                 <img src={`http://localhost:8080${img.url}`} alt="Hotel" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                 <button onClick={() => handleDeleteImage(img.id)} className="absolute top-2 right-2 bg-rose-500 text-white rounded p-1.5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-rose-600 shadow-sm">
                   <X size={14} />
                 </button>
               </div>
            ))}
            {hotelImages.length === 0 && <div className="col-span-full text-center py-8 text-slate-400 italic">No images uploaded yet.</div>}
          </div>
        </div>
      );
    }
    
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold text-slate-800 mb-1">Manage Hotels & Rooms</h3>
        <p className="text-sm text-slate-500 mb-6">Select a property to configure its rooms.</p>
        
        <div className="overflow-x-auto">
          <table className="table table-zebra table-sm">
            <thead className="bg-slate-100 text-slate-600 text-xs uppercase tracking-wider">
              <tr><th className="rounded-tl-lg py-3 pl-4">ID</th><th className="py-3">Name</th><th className="py-3">City</th><th className="py-3">Rating</th><th className="rounded-tr-lg py-3 text-right pr-4">Action</th></tr>
            </thead>
            <tbody>
              {hotels.map(h => (
                <tr key={h.id}>
                  <td className="pl-4 font-mono text-xs text-slate-500">PROP-{h.id}</td>
                  <td className="font-bold text-slate-800">{h.name}</td>
                  <td className="text-slate-600">{h.city}</td>
                  <td><span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-xs font-bold">★ {h.rating}</span></td>
                  <td className="text-right pr-4 flex justify-end gap-3">
                    <button className="text-blue-500 hover:text-blue-700 text-xs font-bold uppercase transition" onClick={() => handleManageRooms(h.id)}>Rooms</button>
                    <button className="text-indigo-500 hover:text-indigo-700 text-xs font-bold uppercase transition" onClick={() => handleManageImages(h.id)}>Images</button>
                    <button className="text-rose-500 hover:text-rose-700 text-xs font-bold uppercase transition" onClick={() => handleDeleteHotel(h.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {hotels.length === 0 && <tr><td colSpan="5" className="text-center py-8 text-slate-400">No hotels mapped yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] -mx-4 -my-8 px-4 py-8 lg:-mx-8 lg:-my-8 lg:px-8">
      {/* We use negative margins to bleed into App.js container padding making this a true full dashboard */}
      <div className="flex flex-col lg:flex-row h-full min-h-[90vh] bg-[#f8f9fc]">
        
        {/* Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0 flex flex-col border-r border-slate-200/60 pb-6 pr-6 hidden lg:flex">
          <div className="mb-10 pt-2 px-2">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-3 mb-4">Main Menu</h2>
            <nav className="flex flex-col gap-1.5">
              <button 
                onClick={() => setActiveMenu('overview')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors ${activeMenu === 'overview' ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                <LayoutDashboard size={18} /> Dashboard Overview
              </button>
              <button 
                onClick={() => setActiveMenu('add-hotel')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors ${activeMenu === 'add-hotel' ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                <PlusCircle size={18} /> Add New Hotel
              </button>
              <button 
                onClick={() => setActiveMenu('manage-rooms')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors ${activeMenu === 'manage-rooms' ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                <Building size={18} /> Manage Hotels
              </button>
              <button 
                onClick={() => setActiveMenu('bookings')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors ${activeMenu === 'bookings' ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                <CalendarDays size={18} /> View All Bookings
              </button>
            </nav>
          </div>
          
          <div className="mt-auto px-2">
            <button 
              onClick={handleExitAdmin}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg font-semibold text-sm text-rose-500 hover:bg-rose-50 w-full transition-colors"
            >
              <LogOut size={18} /> Exit Admin
            </button>
          </div>
        </aside>

        {/* Mobile Tabs */}
        <div className="lg:hidden mb-6 overflow-x-auto bg-white rounded-lg p-1 shadow-sm border border-slate-100 flex shadow-sm">
          <button onClick={() => setActiveMenu('overview')} className={`px-4 py-2 text-sm font-semibold rounded-md flex-none ${activeMenu === 'overview' ? 'bg-primary text-white' : 'text-slate-600'}`}>Overview</button>
          <button onClick={() => setActiveMenu('add-hotel')} className={`px-4 py-2 text-sm font-semibold rounded-md flex-none ${activeMenu === 'add-hotel' ? 'bg-primary text-white' : 'text-slate-600'}`}>Add Hotel</button>
          <button onClick={() => setActiveMenu('manage-rooms')} className={`px-4 py-2 text-sm font-semibold rounded-md flex-none ${activeMenu === 'manage-rooms' ? 'bg-primary text-white' : 'text-slate-600'}`}>Hotels</button>
          <button onClick={handleExitAdmin} className="px-4 py-2 text-sm font-bold text-rose-500">Exit</button>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 lg:pl-8">
          {activeMenu === 'overview' && renderOverview()}
          {activeMenu === 'add-hotel' && renderAddHotel()}
          {activeMenu === 'manage-rooms' && renderManageRooms()}
          {activeMenu === 'bookings' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
               <h3 className="text-xl font-bold text-slate-800 mb-4">Complete Booking Ledger</h3>
               {/* Just reusing the table logic inside the new card design */}
               {renderOverview().props.children.find(c => c.props?.className?.includes('Recent Bookings Table') || true)} 
               {/* Doing it explicit below for full list: */}
               <div className="overflow-x-auto mt-4">
                 <table className="table w-full text-sm">
                    <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="font-semibold px-4 py-3 rounded-tl-lg">ID</th>
                        <th className="font-semibold px-4 py-3">Guest</th>
                        <th className="font-semibold px-4 py-3">Hotel Property</th>
                        <th className="font-semibold px-4 py-3">Dates</th>
                        <th className="font-semibold px-4 py-3">Status</th>
                        <th className="font-semibold px-4 py-3 rounded-tr-lg">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((b, i) => (
                        <tr key={b.id || i} className="border-b border-slate-100 hover:bg-slate-50/50">
                          <td className="px-4 py-3 font-semibold text-blue-500">BK-{b.id || `720${i+1}`}</td>
                          <td className="px-4 py-3 font-semibold text-slate-700">{b.user?.name || 'Guest'}</td>
                          <td className="px-4 py-3 text-slate-600">{b.room?.hotel?.name || 'Hotel'}</td>
                          <td className="px-4 py-3 text-slate-500 text-xs">{b.checkIn} to {b.checkOut}</td>
                          <td className="px-4 py-3"><span className={`px-2.5 py-1 text-[10px] uppercase font-bold rounded-full ${b.status === 'CONFIRMED' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>{b.status || 'CONFIRMED'}</span></td>
                          <td className="px-4 py-3 font-bold text-slate-800">₹{b.totalPrice?.toLocaleString() || 0}</td>
                        </tr>
                      ))}
                    </tbody>
                 </table>
               </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminPage;
