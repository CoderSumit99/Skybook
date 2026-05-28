const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');
const auth = require('../middleware/auth');

// Create booking
router.post('/', auth, async (req, res) => {
  try {
    const { flightId, seatNumber, seatClass, passengerName, passengerEmail, price } = req.body;
    const flight = await Flight.findById(flightId);
    if (!flight) return res.status(404).json({ message: 'Flight not found' });

    // Mark seat as booked
    const seat = flight.seats.find(s => s.seatNumber === seatNumber);
    if (!seat) return res.status(400).json({ message: 'Seat not found' });
    if (seat.isBooked) return res.status(400).json({ message: 'Seat already booked' });
    seat.isBooked = true;
    await flight.save();

    const bookingRef = 'SB' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const booking = new Booking({
      user: req.user.id,
      flight: flightId,
      flightNumber: flight.flightNumber,
      from: flight.from,
      fromCode: flight.fromCode,
      to: flight.to,
      toCode: flight.toCode,
      departure: flight.departure,
      arrival: flight.arrival,
      date: flight.date,
      airline: flight.airline,
      seatNumber,
      seatClass,
      passengerName,
      passengerEmail,
      price,
      bookingRef,
    });
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user bookings
router.get('/my', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cancel booking
router.delete('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user.id });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // Unbook the seat
    const flight = await Flight.findById(booking.flight);
    if (flight) {
      const seat = flight.seats.find(s => s.seatNumber === booking.seatNumber);
      if (seat) seat.isBooked = false;
      await flight.save();
    }

    await booking.deleteOne();
    res.json({ message: 'Booking cancelled' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
