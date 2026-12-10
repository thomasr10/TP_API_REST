const { findSlotById } = require('../models/slot.model');
const { createReservation } = require('../models/reservation.model');

function reserveSlot(req, res) {
	const { slotId } = req.body;
	const slot = findSlotById(slotId);

	if (!slot) {
		return res.status(404).json({ message: 'Créneau introuvable.' });
	}

	const reservation = createReservation(slotId);

	if (!reservation) {
		return res.status(409).json({ message: 'Ce créneau est déjà réservé.' });
	}

	res.status(201).json({
		message: 'Créneau réservé.',
		reservation
	});
}

module.exports = { reserveSlot };

