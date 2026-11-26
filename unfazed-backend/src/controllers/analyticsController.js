const Session = require('../models/Session');
const Payment = require('../models/Payment');

exports.overview = async (req, res, next) => {
  try {
    const revenue = await Payment.aggregate([
      { $match: { therapist: require('mongoose').Types.ObjectId(req.user.id), status: 'paid' } },
      { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }, total: { $sum: '$netAmount' }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    const sessions = await Session.aggregate([
      { $match: { therapist: require('mongoose').Types.ObjectId(req.user.id) } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    const total = sessions.reduce((a, s) => a + s.count, 0);
    const noShow = sessions.find(s => s._id === 'no_show')?.count || 0;
    res.json({ revenueTrend: revenue, sessionBreakdown: sessions, noShowRate: total ? noShow / total : 0 });
  } catch (e) { next(e); }
};
