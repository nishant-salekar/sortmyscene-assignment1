const Seat = require("../models/Seat");

const generateSeats = async (
  req,
  res
) => {
  try {
    const { eventId } = req.body;

    const seats = [];

    const rows = [
      "A",
      "B",
      "C",
      "D",
      "E",
    ];

    rows.forEach((row) => {
      for (
        let i = 1;
        i <= 10;
        i++
      ) {
        seats.push({
          eventId,
          seatNumber:
            row + i,
        });
      }
    });

    await Seat.insertMany(
      seats
    );

    res.status(201).json({
      message:
        "Seats Created Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  generateSeats,
};


const getSeats = async (
  req,
  res
) => {
  try {
    const seats =
      await Seat.find({
        eventId:
          req.params.eventId,
      });

    res.status(200).json(
      seats
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  generateSeats,
  getSeats,
};