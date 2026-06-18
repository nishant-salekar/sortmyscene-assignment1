const mongoose =
  require("mongoose");

const bookingSchema =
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

      totalAmount: Number,
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Booking",
    bookingSchema
  );