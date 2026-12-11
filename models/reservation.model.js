const { randomUUID } = require('node:crypto');

// Une réservation par créneau : la clé de la Map est l'identifiant du créneau.
const reservationsBySlotId = new Map();

function findReservationBySlotId(slotId) {
	return reservationsBySlotId.get(slotId) || null;
}

function createReservation(slotId) {
	if (reservationsBySlotId.has(slotId)) {
		return null;
	}

	const reservation = {
		id: randomUUID(),
		slotId,
		reservedAt: new Date().toISOString()
	};

	reservationsBySlotId.set(slotId, reservation);
	return reservation;
}

module.exports = { findReservationBySlotId, createReservation };