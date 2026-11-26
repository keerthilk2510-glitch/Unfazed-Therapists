const crypto = require('crypto');
const Payment = require('../models/Payment');
const Session = require('../models/Session');
const Therapist = require('../models/Therapist');
const Client = require('../models/Client');
const getRazorpay = require('../config/razorpay');
const { generateInvoice } = require('../services/invoiceService');

exports.createOrder = async (req, res, next) => {
  try {
    const { sessionId } = req.body;
    const session = await Session.findById(sessionId);
    if (!session) return res.status(404).json({ message: 'Session not found' });
    const therapist = await Therapist.findById(session.therapist);
    const amount = therapist.pricePerSession * 100;
    let order = { id: `order_stub_${Date.now()}`, amount, currency: 'INR' };
    try { order = await getRazorpay().orders.create({ amount, currency: 'INR' }); } catch { /* stub mode */ }
    const payment = await Payment.create({
      therapist: session.therapist, client: session.client, session: session._id,
      gatewayTransactionId: order.id, amount: amount / 100, platformFee: 0, netAmount: amount / 100,
    });
    res.json({ orderId: order.id, amount, paymentId: payment._id, keyId: process.env.RAZORPAY_KEY_ID || 'stub' });
  } catch (e) { next(e); }
};
exports.verify = async (req, res, next) => {
  try {
    const { paymentId, razorpay_payment_id } = req.body;
    const payment = await Payment.findById(paymentId);
    if (!payment) return res.status(404).json({ message: 'Payment not found' });
    payment.status = 'paid'; payment.gatewayTransactionId = razorpay_payment_id || payment.gatewayTransactionId;
    const therapist = await Therapist.findById(payment.therapist);
    const client = await Client.findById(payment.client);
    payment.invoicePath = generateInvoice(payment, therapist, client);
    await payment.save();
    res.json(payment);
  } catch (e) { next(e); }
};
exports.webhook = (req, res) => {
  const signature = req.headers['x-razorpay-signature'];
  const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '').update(JSON.stringify(req.body)).digest('hex');
  if (signature !== expected) return res.status(400).json({ message: 'Invalid signature' });
  console.log('Razorpay webhook verified:', req.body.event);
  res.json({ received: true });
};
exports.listPackages = async (req, res, next) => {
  try {
    const Package = require('../models/Package');
    res.json(await Package.find({ therapist: req.user.id, active: true }));
  } catch (e) { next(e); }
};
exports.createPackage = async (req, res, next) => {
  try {
    const Package = require('../models/Package');
    res.status(201).json(await Package.create({ ...req.body, therapist: req.user.id }));
  } catch (e) { next(e); }
};
