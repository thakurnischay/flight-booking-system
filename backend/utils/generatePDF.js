const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

module.exports = (booking) => {
  const ticketsDir = path.join(__dirname, "../tickets");
  if (!fs.existsSync(ticketsDir)) fs.mkdirSync(ticketsDir);

  const filePath = path.join(ticketsDir, `${booking.pnr}.pdf`);
  const doc = new PDFDocument();

  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(18).text("Flight Ticket", { align: "center" });
  doc.moveDown();
  doc.fontSize(12).text(`Passenger: ${booking.passenger_name}`);
  doc.text(`Airline: ${booking.airline}`);
  doc.text(`Flight ID: ${booking.flight_id}`);
  doc.text(`Route: ${booking.route}`);
  doc.text(`Price Paid: ₹${booking.price_paid}`);
  doc.text(`PNR: ${booking.pnr}`);
  doc.text(`Booking Time: ${new Date().toLocaleString()}`);

  doc.end();

  return filePath;
};
