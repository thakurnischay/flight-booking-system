const express = require("express");
const router = express.Router();

const {
  bookFlight,
  getBookings
} = require("../controllers/bookingController");

router.post("/", bookFlight);
router.get("/", getBookings);

module.exports = router;
