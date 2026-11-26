const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

module.exports = function generateInvoice(payment, therapist, client) {
  const dir = path.join(__dirname, '..', '..', 'uploads', 'invoices');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `invoice-${payment._id}.pdf`);
  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  doc.pipe(fs.createWriteStream(file));
  doc.fontSize(22).text('Unfazed Invoice', { align: 'center' }).moveDown();
  doc.fontSize(12).text(`Invoice ID: ${payment._id}`).text(`Therapist: ${therapist.name}`).text(`Client: ${client ? client.name : 'N/A'}`).moveDown();
  doc.text(`Amount: INR ${payment.amount}`).text(`Platform fee: INR ${payment.platformFee}`).text(`Net payable: INR ${payment.netAmount}`).text(`Status: ${payment.status}`);
  doc.end();
  return file;
};
