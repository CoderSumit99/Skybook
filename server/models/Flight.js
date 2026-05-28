const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
  seatNumber: String,
  class: { type: String, enum: ['economy', 'business', 'first'] },
  isBooked: { type: Boolean, default: false },
  isWindow: { type: Boolean, default: false },
  isAisle: { type: Boolean, default: false },
});

const flightSchema = new mongoose.Schema({
  flightNumber: { type: String, required: true, unique: true },
  airline: String,
  from: String,
  fromCode: String,
  to: String,
  toCode: String,
  departure: String,
  arrival: String,
  duration: String,
  date: String,
  price: {
    economy: Number,
    business: Number,
    first: Number,
  },
  status: { type: String, default: 'On Time' },
  aircraft: String,
  gate: String,
  terminal: String,
  seats: [seatSchema],
});

module.exports = mongoose.model('Flight', flightSchema);
