const express = require('express');
const { register, login } = require('../Controllers/UserController');
const { checkEmailAndPassword } = require('../middlewares/userMiddleware');

const router = express.Router();

router.get('/slots', (req, res) => {
  res.status(501).json({
    message: 'La consultation des créneaux n’est pas encore implémentée.'
  });
});

router.post('/reservations', (req, res) => {
  res.status(501).json({
    message: 'La réservation des créneaux n’est pas encore implémentée.'
  });
});


// USERS ROUTES
router.post('/users/register', checkEmailAndPassword, register);
router.post('/users/login', checkEmailAndPassword, login)

module.exports = router;