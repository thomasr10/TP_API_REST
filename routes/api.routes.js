const express = require('express');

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

module.exports = router;