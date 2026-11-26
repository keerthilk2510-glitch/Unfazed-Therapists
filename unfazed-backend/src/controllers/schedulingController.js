const Availability = require('../models/Availability');
const Session = require('../models/Session');
const Client = require('../models/Client');
const { notify } = require('../services/notificationService');

exports.getAvailability = async (req, res, next) => {
  try {
    let doc = await Availability.findOne({ therapist: req.user.id });
    if (!doc) doc = await Availability.create({ therapist: req.user.id });
    res.json(doc);
  } catch (e) { next(e); }
};
exports.updateAvailability = async (req, res, next) => {
  try {
    const doc = await Availability.findOneAndUpdate(
      { therapist: req.user.id }, req.body, { new: true, upsert: true });
    res.json(doc);
  } catch (e) { next(e); }
};
exports.openSlots = async (req, res, next) => {
  try {
    const { therapistId, date } = req.query;
    const availability = await Availability.findOne({ therapist: therapistId });
    if (!availability) return res.json([]);
    const day = new Date(date).getDay();
    const windows = (availability.weekly || []).filter(w => w.dayOfWeek === day);
    const booked = await Session.find({ therapist: therapistId, status: { $ne: 'cancelled' } }).select('startsAt');
    const bookedTimes = booked.map(s => new Date(s.startsAt).toISOString());
    const slots = [];
    windows.forEach(w => {
      let cursor = new Date(`${date}T${w.start}:00`);
      const end = new Date(`${date}T${w.end}:00`);
      while (cursor < end) {
        const iso = cursor.toISOString();
        if (!bookedTimes.includes(iso)) slots.push(iso);
        cursor = new Date(cursor.getTime() + 45 * 60000);
      }
    });
    res.json(slots);
  } catch (e) { next(e); }
};
exports.book = async (req, res, next) => {
  try {
    const { therapistId, clientName, clientEmail, startsAt, durationMinutes } = req.body;
    let client = await Client.findOne({ therapist: therapistId, email: clientEmail });
    if (!client) client = await Client.create({ therapist: therapistId, name: clientName, email: clientEmail });
    const session = await Session.create({ therapist: therapistId, client: client._id, startsAt, durationMinutes: durationMinutes || 45 });
    await notify('booking.confirmed', { email: clientEmail, startsAt });
    res.status(201).json(session);
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ message: 'Slot already booked' });
    next(e);
  }
};
exports.listSessions = async (req, res, next) => {
  try {
    const sessions = await Session.find({ therapist: req.user.id }).populate('client', 'name email').sort({ startsAt: 1 });
    res.json(sessions);
  } catch (e) { next(e); }
};
exports.updateStatus = async (req, res, next) => {
  try {
    const s = await Session.findOneAndUpdate({ _id: req.params.id, therapist: req.user.id }, { status: req.body.status }, { new: true });
    res.json(s);
  } catch (e) { next(e); }
};
