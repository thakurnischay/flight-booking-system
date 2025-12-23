const db = require("../config/db");

exports.getFlights = (req, res) => {
  const query = "SELECT * FROM flights LIMIT 10";

  db.query(query, (err, flights) => {
    if (err) return res.status(500).json({ error: "DB error" });

    const now = new Date();

    flights.forEach((flight) => {
      if (flight.last_attempt) {
        const diffMinutes =
          (now - new Date(flight.last_attempt)) / (1000 * 60);

        // Reset after 10 minutes
        if (diffMinutes > 10) {
          db.query(
            "UPDATE flights SET attempt_count = 0, current_price = base_price WHERE id = ?",
            [flight.id]
          );
          flight.attempt_count = 0;
          flight.current_price = flight.base_price;
        }
      }
    });

    res.json(flights);
  });
};
