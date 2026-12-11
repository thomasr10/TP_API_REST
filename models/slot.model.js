const slots = require('../data/slots');

function findSlotById(id) {
	return slots.find((slot) => slot.id === id) || null;
}

function getAllSlots() {
	return slots;
}

module.exports = { findSlotById, getAllSlots };