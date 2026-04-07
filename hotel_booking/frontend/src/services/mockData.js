export const mockUsers = [
  {
    id: 1,
    name: "Lokesh Narne",
    email: "lokesh@gmail.com",
    role: "USER",
    createdAt: "2025-01-15T10:00:00"
  },
  {
    id: 2,
    name: "Admin User",
    email: "admin@hotel.com",
    role: "ADMIN",
    createdAt: "2025-01-01T10:00:00"
  }
];

export const mockHotels = [
  {
    id: 1,
    name: "Taj Mumbai",
    location: "Mumbai",
    description: "Experience the pinnacle of luxury at Taj Mumbai. Located in the heart of South Mumbai with stunning views of the Arabian Sea. World-class dining, spa, and concierge services await you.",
    amenities: "WiFi,Pool,Gym,Restaurant,Spa,Bar,Valet Parking",
    rating: 4.8,
    createdAt: "2025-01-01T00:00:00"
  },
  {
    id: 2,
    name: "The Leela Hyderabad",
    location: "Hyderabad",
    description: "A premium urban retreat near HITEC City. Ideal for business and leisure travellers. Features modern architecture, rooftop pool, and multi-cuisine restaurant.",
    amenities: "WiFi,Pool,Spa,Bar,Gym,Conference Rooms,Airport Shuttle",
    rating: 4.6,
    createdAt: "2025-01-02T00:00:00"
  },
  {
    id: 3,
    name: "ITC Grand Chola",
    location: "Chennai",
    description: "Chennai's most iconic 5-star hotel. Inspired by Chola dynasty architecture with impeccable service and exquisite dining options.",
    amenities: "WiFi,Pool,Restaurant,Spa,Valet,Business Center",
    rating: 4.7,
    createdAt: "2025-01-03T00:00:00"
  },
  {
    id: 4,
    name: "Oberoi Bengaluru",
    location: "Bangalore",
    description: "An oasis of calm in the bustling tech city. Lush gardens, infinity pool, and award-winning cuisine make this a favourite for discerning guests.",
    amenities: "WiFi,Pool,Gym,Restaurant,Spa,Valet",
    rating: 4.9,
    createdAt: "2025-01-04T00:00:00"
  },
  {
    id: 5,
    name: "Park Hyatt Delhi",
    location: "Delhi",
    description: "Situated in the diplomatic enclave of Chanakyapuri. Contemporary design, personalised service, and some of Delhi's finest restaurants.",
    amenities: "WiFi,Pool,Gym,Restaurant,Bar,Spa,Airport Transfer",
    rating: 4.7,
    createdAt: "2025-01-05T00:00:00"
  }
];

export const mockRooms = [
  { id: 1, hotelId: 1, type: "SINGLE", pricePerNight: 3500, capacity: 1, isAvailable: true, amenities: "WiFi,AC,TV,Mini Bar" },
  { id: 2, hotelId: 1, type: "DOUBLE", pricePerNight: 5500, capacity: 2, isAvailable: true, amenities: "WiFi,AC,TV,Mini Bar,Bathtub" },
  { id: 3, hotelId: 1, type: "SUITE",  pricePerNight: 12000, capacity: 4, isAvailable: false, amenities: "WiFi,AC,TV,Mini Bar,Jacuzzi,Living Room" },
  { id: 4, hotelId: 2, type: "SINGLE", pricePerNight: 4000, capacity: 1, isAvailable: true, amenities: "WiFi,AC,TV" },
  { id: 5, hotelId: 2, type: "DOUBLE", pricePerNight: 6500, capacity: 2, isAvailable: true, amenities: "WiFi,AC,TV,Balcony" },
  { id: 6, hotelId: 2, type: "SUITE",  pricePerNight: 14000, capacity: 4, isAvailable: true, amenities: "WiFi,AC,TV,Jacuzzi,Kitchenette" },
  { id: 7, hotelId: 3, type: "DOUBLE", pricePerNight: 5000, capacity: 2, isAvailable: true, amenities: "WiFi,AC,TV,Heritage Decor" },
  { id: 8, hotelId: 3, type: "SUITE",  pricePerNight: 15000, capacity: 4, isAvailable: true, amenities: "WiFi,AC,TV,Private Pool,Butler Service" },
  { id: 9, hotelId: 4, type: "SINGLE", pricePerNight: 5500, capacity: 1, isAvailable: true, amenities: "WiFi,AC,TV,Garden View" },
  { id: 10, hotelId: 4, type: "DOUBLE", pricePerNight: 8000, capacity: 2, isAvailable: false, amenities: "WiFi,AC,TV,Pool View,Mini Bar" },
  { id: 11, hotelId: 5, type: "DOUBLE", pricePerNight: 7000, capacity: 2, isAvailable: true, amenities: "WiFi,AC,TV,City View" },
  { id: 12, hotelId: 5, type: "SUITE",  pricePerNight: 18000, capacity: 4, isAvailable: true, amenities: "WiFi,AC,TV,Jacuzzi,Diplomatic Suite" }
];

export const mockBookings = [
  {
    id: 101,
    user: { id: 1, name: "Lokesh Narne", email: "lokesh@gmail.com" },
    room: {
      id: 2,
      type: "DOUBLE",
      pricePerNight: 5500,
      hotel: { id: 1, name: "Taj Mumbai", location: "Mumbai" }
    },
    checkIn: "2025-05-01",
    checkOut: "2025-05-03",
    totalPrice: 11000,
    status: "CONFIRMED",
    createdAt: "2025-04-10T14:30:00"
  },
  {
    id: 102,
    user: { id: 1, name: "Lokesh Narne", email: "lokesh@gmail.com" },
    room: {
      id: 5,
      type: "DOUBLE",
      pricePerNight: 6500,
      hotel: { id: 2, name: "The Leela Hyderabad", location: "Hyderabad" }
    },
    checkIn: "2025-03-15",
    checkOut: "2025-03-17",
    totalPrice: 13000,
    status: "CANCELLED",
    createdAt: "2025-03-01T09:00:00"
  }
];

export const mockLoginResponse = {
  token: "eyJhbGciOiJIUzI1NiJ9.mocktoken.signature",
  userId: 1,
  name: "Lokesh Narne",
  role: "USER"
};

export const mockBookingConfirmResponse = {
  id: 999,
  user: { id: 1, name: "Lokesh Narne", email: "lokesh@gmail.com" },
  room: {
    id: 2,
    type: "DOUBLE",
    pricePerNight: 5500,
    hotel: { id: 1, name: "Taj Mumbai", location: "Mumbai" }
  },
  checkIn: "2025-06-01",
  checkOut: "2025-06-03",
  totalPrice: 11000,
  status: "CONFIRMED",
  createdAt: "2025-04-20T12:00:00"
};
