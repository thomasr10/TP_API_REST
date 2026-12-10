const express = require('express');
const { listSlots } = require('../controllers/slot.controller');
const { reserveSlot } = require('../controllers/reservation.controller');
const { validateReservation } = require('../middlewares/validation.middleware');

const router = express.Router();

// GET /api/slots
router.get('/slots', listSlots);

// POST /api/reservations
router.post('/reservations', validateReservation, reserveSlot);

module.exports = router;