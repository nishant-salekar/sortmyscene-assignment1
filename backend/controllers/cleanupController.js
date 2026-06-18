const Reservation = require("../models/Reservation");
const Seat = require("../models/Seat");

const releaseExpiredReservations =
  async () => {
    try {
      const expiredReservations =
        await Reservation.find({
          expiresAt: {
            $lt: new Date(),
          },
        });

      for (const reservation of expiredReservations) {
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
              "available",
          }
        );

        await Reservation.findByIdAndDelete(
          reservation._id
        );
      }

      if (
        expiredReservations.length > 0
      ) {
        console.log(
          `${expiredReservations.length} reservation(s) released`
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

module.exports =
  releaseExpiredReservations;