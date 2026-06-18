const mongoose =
  require("mongoose");

const eventSchema =
  new mongoose.Schema(
    {
      title: String,

      description: String,

      image: String,

      venue: String,

      date: Date,

      price: Number,
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Event",
    eventSchema
  );