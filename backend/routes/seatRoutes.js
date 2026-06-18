const express =
  require("express");

const router =
  express.Router();

const {
  generateSeats,
  getSeats,
} = require(
  "../controllers/seatController"
);

router.post(
  "/generate",
  generateSeats
);

router.get(
  "/:eventId",
  getSeats
);

module.exports = router;