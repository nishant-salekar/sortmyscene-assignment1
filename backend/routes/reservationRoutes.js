const express =
  require("express");

const router =
  express.Router();

const {
  reserveSeats,
  confirmBooking,
} = require(
  "../controllers/reservationController"
);

router.post(
  "/",
  reserveSeats
);

router.post(
  "/confirm",
  confirmBooking
);

module.exports = router;