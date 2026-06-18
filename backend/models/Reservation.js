const mongoose =
  require("mongoose");

const reservationSchema =
  new mongoose.Schema(
    {
      userId: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",
      },

      eventId: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "Event",
      },

      seats: [String],

      expiresAt: Date,
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Reservation",
    reservationSchema
  );