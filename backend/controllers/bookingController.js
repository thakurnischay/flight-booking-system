const db = require("../config/db");
const { v4: uuidv4 } = require("uuid");
const generatePDF = require("../utils/generatePDF");

/**
 * BOOK A FLIGHT
 * - Applies surge pricing
 * - Checks wallet balance
 * - Deducts wallet
 * - Stores booking
 * - Generates PDF ticket
 */
exports.bookFlight = (req, res) => {
  const { flight_id, passenger_name } = req.body;

  if (!flight_id || !passenger_name) {
    return res
      .status(400)
      .json({ error: "flight_id and passenger_name are required" });
  }

  // 1️⃣ Get flight
  db.query(
    "SELECT * FROM flights WHERE flight_id = ?",
    [flight_id],
    (err, flightRows) => {
      if (err || flightRows.length === 0) {
        return res.status(404).json({ error: "Flight not found" });
      }

      const flight = flightRows[0];
      const now = new Date();

      // 2️⃣ Surge pricing logic
      let attempts = flight.attempt_count + 1;
      let finalPrice = flight.current_price;

      if (attempts >= 3) {
        finalPrice = Math.round(flight.base_price * 1.1);
      }

      db.query(
        `UPDATE flights
         SET attempt_count = ?, last_attempt = ?, current_price = ?
         WHERE id = ?`,
        [attempts, now, finalPrice, flight.id]
      );

      // 3️⃣ Check wallet
      db.query("SELECT balance FROM wallet WHERE id = 1", (err, walletRows) => {
        if (err) return res.status(500).json({ error: "Wallet error" });

        const balance = walletRows[0].balance;

        if (balance < finalPrice) {
          return res.status(400).json({ error: "Insufficient wallet balance" });
        }

        // 4️⃣ Deduct wallet balance
        db.query(
          "UPDATE wallet SET balance = balance - ? WHERE id = 1",
          [finalPrice]
        );

        // 5️⃣ Store booking
        const pnr = uuidv4().slice(0, 8).toUpperCase();
        const route = `${flight.departure_city} → ${flight.arrival_city}`;

        db.query(
          `INSERT INTO bookings
           (passenger_name, flight_id, airline, route, price_paid, pnr)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [
            passenger_name,
            flight.flight_id,
            flight.airline,
            route,
            finalPrice,
            pnr
          ],
          () => {
            // 6️⃣ Generate PDF ticket
            const pdfPath = generatePDF({
              passenger_name,
              airline: flight.airline,
              flight_id: flight.flight_id,
              route,
              price_paid: finalPrice,
              pnr
            });

            res.json({
              message: "Booking successful",
              pnr,
              final_price: finalPrice,
              ticket_pdf: pdfPath
            });
          }
        );
      });
    }
  );
};

/**
 * GET BOOKING HISTORY
 */
exports.getBookings = (req, res) => {
  db.query(
    "SELECT * FROM bookings ORDER BY booking_time DESC",
    (err, rows) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json(rows);
    }
  );
};
