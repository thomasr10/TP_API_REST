const express = require('express');
const { register, login } = require('../Controllers/UserController');
const { checkEmailAndPassword } = require('../middlewares/userMiddleware');
const { listSlots } = require('../controllers/slot.controller');
const { reserveSlot } = require('../controllers/reservation.controller');
const { validateReservation } = require('../middlewares/validation.middleware');

const router = express.Router();

router.get('/slots', listSlots);
router.post('/reservations', validateReservation, reserveSlot);

// USERS ROUTES
router.post('/users/register', checkEmailAndPassword, register);
router.post('/users/login', checkEmailAndPassword, login)

module.exports = router;