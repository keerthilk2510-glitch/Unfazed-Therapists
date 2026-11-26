const Therapist = require('../models/Therapist');
exports.getPublicProfile = async (req, res, next) => {
  try {
    const t = await Therapist.findOne({ slug: req.params.slug }).select('name slug bio specializations languages sessionDuration pricePerSession');
    if (!t) return res.status(404).json({ message: 'Therapist not found' });
    res.json(t);
  } catch (e) { next(e); }
};
exports.updateProfile = async (req, res, next) => {
  try {
    const allowed = ['name','bio','specializations','languages','sessionDuration','pricePerSession'];
    const update = {}; allowed.forEach(k => { if (req.body[k] !== undefined) update[k] = req.body[k]; });
    const t = await Therapist.findByIdAndUpdate(req.user.id, update, { new: true }).select('-passwordHash');
    res.json(t);
  } catch (e) { next(e); }
};
