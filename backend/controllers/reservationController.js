const Reservation = require("../models/Reservation");
const Seat = require("../models/Seat");
const Booking = require("../models/Booking");

const reserveSeats = async (
  req,
  res
) => {
  try {

    console.log(
      "BODY:",
      req.body
    );

    const {
      eventId,
      seats,
    } = req.body;

    console.log(
      "eventId:",
      eventId
    );

    console.log(
      "seats:",
      seats
    );

    const existingSeats =
      await Seat.find({
        eventId,
        seatNumber: {
          $in: seats,
        },
      });

    console.log(
      "Found Seats:",
      existingSeats
    );

    if (
      existingSeats.length !==
      seats.length
    ) {
      return res.status(400).json({
        message:
          "Some selected seats do not exist",
      });
    }

    const unavailableSeats =
      existingSeats.filter(
        (seat) =>
          seat.status !==
          "available"
      );

    console.log(
      "Unavailable:",
      unavailableSeats
    );

    if (
      unavailableSeats.length > 0
    ) {
      return res.status(400).json({
        message:
          "Some seats are already reserved/booked",
      });
    }

    await Seat.updateMany(
      {
        eventId,
        seatNumber: {
          $in: seats,
        },
      },
      {
        status: "reserved",
      }
    );

    const reservation =
      await Reservation.create({
        eventId,
        seats,
        expiresAt:
          new Date(
            Date.now() +
              10 *
                60 *
                1000
          ),
      });

    res.status(201).json({
      message:
        "Seats Reserved Successfully",
      reservation,
    });

  } catch (error) {

    console.log(
      "ERROR:",
      error
    );

    res.status(500).json({
      message:
        error.message,
    });

  }
};

const confirmBooking =
  async (req, res) => {
    try {

      const {
        reservationId,
      } = req.body;

      const reservation =
        await Reservation.findById(
          reservationId
        );

      if (
        !reservation
      ) {
        return res
          .status(404)
          .json({
            message:
              "Reservation not found",
          });
      }

      await Seat.updateMany(
        {
          eventId:
            reservation.eventId,
          seatNumber: {
            $in:
              reservation.seats,
          },
        },
        {
          status:
            "booked",
        }
      );

      const booking =
        await Booking.create({
          eventId:
            reservation.eventId,
          seats:
            reservation.seats,
          totalAmount:
            reservation.seats
              .length * 500,
        });

      await Reservation.findByIdAndDelete(
        reservationId
      );

      res.status(201).json({
        message:
          "Booking Confirmed",
        booking,
      });

    } catch (error) {

      console.log(
        error
      );

      res.status(500).json({
        message:
          error.message,
      });

    }
  };

module.exports = {
  reserveSeats,
  confirmBooking,
};