const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  flight: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight', required: true },
  flightNumber: String,
  from: String,
  fromCode: String,
  to: String,
  toCode: String,
  departure: String,
  arrival: String,
  date: String,
  airline: String,
  seatNumber: String,
  seatClass: String,
  passengerName: String,
  passengerEmail: String,
  price: Number,
  bookingRef: String,
  status: { type: String, default: 'Confirmed' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Booking', bookingSchema);
