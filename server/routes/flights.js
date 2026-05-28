const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');

// Search flights
router.get('/search', async (req, res) => {
  try {
    const { from, to, date } = req.query;
    const query = {};
    if (from) query.from = new RegExp(from, 'i');
    if (to) query.to = new RegExp(to, 'i');
    if (date) query.date = date;
    const flights = await Flight.find(query).select('-seats');
    res.json(flights);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all flights (for tracking board)
router.get('/', async (req, res) => {
  try {
    const flights = await Flight.find().select('-seats').limit(30);
    res.json(flights);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single flight with seats
router.get('/:id', async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) return res.status(404).json({ message: 'Flight not found' });
    res.json(flight);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
