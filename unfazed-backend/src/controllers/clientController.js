const Client = require('../models/Client');
const { notify } = require('../services/notificationService');

exports.list = async (req, res, next) => {
  try {
    const { status, tag, q } = req.query;
    const filter = { therapist: req.user.id };
    if (status) filter.status = status;
    if (tag) filter.tags = tag;
    if (q) filter.name = new RegExp(q, 'i');
    res.json(await Client.find(filter).sort({ createdAt: -1 }));
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try {
    const client = await Client.create({ ...req.body, therapist: req.user.id });
    res.status(201).json(client);
  } catch (e) { next(e); }
};
exports.get = async (req, res, next) => {
  try {
    const client = await Client.findOne({ _id: req.params.id, therapist: req.user.id });
    if (!client) return res.status(404).json({ message: 'Client not found' });
    res.json(client);
  } catch (e) { next(e); }
};
exports.submitIntake = async (req, res, next) => {
  try {
    const client = await Client.findOneAndUpdate(
      { _id: req.params.id, therapist: req.user.id },
      { intake: { ...req.body, consentAcceptedAt: req.body.consentAccepted ? new Date() : null, consentText: req.body.consentText || 'Standard therapy consent' } },
      { new: true }
    );
    if (!client) return res.status(404).json({ message: 'Client not found' });
    await notify('intake.submitted', { clientId: client._id });
    res.json(client);
  } catch (e) { next(e); }
};
