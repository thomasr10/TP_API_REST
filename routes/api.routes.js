const express = require('express');
const { register, login } = require('../Controllers/UserController');
const { checkEmailAndPassword, checkToken } = require('../middlewares/userMiddleware');
const { listSlots } = require('../controllers/slot.controller');
const { reserveSlot } = require('../controllers/reservation.controller');
const { validateReservation } = require('../middlewares/validation.middleware');

const router = express.Router();

router.get('/slots', checkToken, listSlots);
router.post('/reservations', checkToken, validateReservation, reserveSlot);

// USERS ROUTES
router.post('/users/register', checkEmailAndPassword, register);
router.post('/users/login', checkEmailAndPassword, login)

module.exports = router;