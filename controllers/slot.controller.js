const { getAllSlots } = require('../models/slot.model');
const { findReservationBySlotId } = require('../models/reservation.model');

function listSlots(req, res) {
	const slots = getAllSlots().map((slot) => ({
		...slot,
		available: !findReservationBySlotId(slot.id)
	}));

	res.status(200).json(slots);
}

module.exports = { listSlots };