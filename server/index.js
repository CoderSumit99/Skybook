const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/flights', require('./routes/flights'));
app.use('/api/bookings', require('./routes/bookings'));

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/skybook';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    seedFlights();
  })
  .catch(err => console.error('MongoDB connection error:', err));

// Seed sample flights
async function seedFlights() {
  const Flight = require('./models/Flight');
  const count = await Flight.countDocuments();
  if (count === 0) {
    const airlines = ['SkyBook Air', 'Horizon Express', 'AeroPeak', 'BlueSky Wings'];
    const routes = [
      { from: 'Delhi', fromCode: 'DEL', to: 'Mumbai', toCode: 'BOM' },
      { from: 'Mumbai', fromCode: 'BOM', to: 'Bangalore', toCode: 'BLR' },
      { from: 'Delhi', fromCode: 'DEL', to: 'Kolkata', toCode: 'CCU' },
      { from: 'Chennai', fromCode: 'MAA', to: 'Hyderabad', toCode: 'HYD' },
      { from: 'Mumbai', fromCode: 'BOM', to: 'Dubai', toCode: 'DXB' },
      { from: 'Delhi', fromCode: 'DEL', to: 'Singapore', toCode: 'SIN' },
      { from: 'Bangalore', fromCode: 'BLR', to: 'London', toCode: 'LHR' },
      { from: 'Delhi', fromCode: 'DEL', to: 'New York', toCode: 'JFK' },
    ];
    const statuses = ['On Time', 'On Time', 'On Time', 'Delayed', 'Boarding', 'Departed'];

    const flights = [];
    for (let i = 0; i < 24; i++) {
      const route = routes[i % routes.length];
      const airline = airlines[i % airlines.length];
      const depHour = 5 + (i * 75) % 18;
      const depMin = (i * 23) % 60;
      const duration = 90 + (i * 37) % 300;
      const arrHour = Math.floor(depHour + duration / 60) % 24;
      const arrMin = (depMin + duration) % 60;
      const seats = generateSeats();
      flights.push({
        flightNumber: `SB${1000 + i}`,
        airline,
        from: route.from,
        fromCode: route.fromCode,
        to: route.to,
        toCode: route.toCode,
        departure: `${String(depHour).padStart(2, '0')}:${String(depMin).padStart(2, '0')}`,
        arrival: `${String(arrHour).padStart(2, '0')}:${String(arrMin).padStart(2, '0')}`,
        duration: `${Math.floor(duration / 60)}h ${duration % 60}m`,
        date: new Date(Date.now() + (i % 7) * 86400000).toISOString().split('T')[0],
        price: { economy: 2500 + (i * 347) % 8000, business: 8000 + (i * 891) % 30000, first: 25000 + (i * 1200) % 60000 },
        status: statuses[i % statuses.length],
        aircraft: ['Boeing 737', 'Airbus A320', 'Boeing 777', 'Airbus A380'][i % 4],
        seats,
        gate: `G${10 + i % 20}`,
        terminal: `T${1 + i % 4}`,
      });
    }
    await Flight.insertMany(flights);
    console.log('✅ Seeded flights');
  }
}

function generateSeats() {
  const seats = [];
  const rows = 30;
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
  for (let r = 1; r <= rows; r++) {
    for (const col of cols) {
      const seatClass = r <= 2 ? 'first' : r <= 7 ? 'business' : 'economy';
      seats.push({
        seatNumber: `${r}${col}`,
        class: seatClass,
        isBooked: Math.random() < 0.35,
        isWindow: col === 'A' || col === 'F',
        isAisle: col === 'C' || col === 'D',
      });
    }
  }
  return seats;
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
