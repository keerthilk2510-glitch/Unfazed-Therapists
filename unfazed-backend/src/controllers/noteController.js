const SessionNote = require('../models/SessionNote');
const Session = require('../models/Session');

// Private notes are never exposed through client-facing serializers.
function toShared(note) {
  return { _id: note._id, session: note.session, type: 'shared', template: note.template, content: note.content, createdAt: note.createdAt };
}
exports.create = async (req, res, next) => {
  try {
    const session = await Session.findOne({ _id: req.body.session, therapist: req.user.id });
    if (!session) return res.status(404).json({ message: 'Session not found' });
    const note = await SessionNote.create({ ...req.body, therapist: req.user.id, client: session.client });
    res.status(201).json(note);
  } catch (e) { next(e); }
};
exports.listTherapist = async (req, res, next) => {
  try {
    res.json(await SessionNote.find({ therapist: req.user.id }).sort({ createdAt: -1 }));
  } catch (e) { next(e); }
};
exports.listSharedForClient = async (req, res, next) => {
  try {
    const notes = await SessionNote.find({ client: req.params.clientId, type: 'shared' }).sort({ createdAt: -1 });
    res.json(notes.map(toShared));
  } catch (e) { next(e); }
};
