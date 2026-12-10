function validateReservation(req, res, next) {
  const body = req.body || {};
  const { slotId } = body;

  if (typeof slotId !== 'string' || !slotId.trim()) {
    return res.status(400).json({
      message: 'Un identifiant de créneau est requis.'
    });
  }

  req.body = { ...body, slotId: slotId.trim() };
  next();
}

module.exports = { validateReservation };