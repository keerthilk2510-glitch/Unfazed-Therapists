// Event-driven notification layer. WhatsApp is stubbed; email uses Nodemailer when configured.
const nodemailer = require('nodemailer');

async function sendEmail(to, subject, text) {
  if (!process.env.SMTP_HOST) { console.log(`[email:stub] ${to}: ${subject}`); return; }
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  await transport.sendMail({ from: process.env.SMTP_USER, to, subject, text });
}

async function notify(event, payload) {
  console.log(`[notification:${event}]`, payload);
  if (event === 'booking.confirmed' && payload.email) {
    await sendEmail(payload.email, 'Session confirmed', `Your session is confirmed for ${payload.startsAt}`);
  }
}
module.exports = { notify, sendEmail };
