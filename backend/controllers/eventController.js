const Event = require("../models/Event");

const getEvents = async (
  req,
  res
) => {
  try {
    const events =
      await Event.find().sort({
        createdAt: -1,
      });

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getEventById = async (
  req,
  res
) => {
  try {
    const event =
      await Event.findById(
        req.params.id
      );

    if (!event) {
      return res.status(404).json({
        message:
          "Event Not Found",
      });
    }

    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getEvents,
  getEventById,
};