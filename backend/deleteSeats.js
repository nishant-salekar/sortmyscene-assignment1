require("dotenv").config();

const mongoose =
  require("mongoose");

const Seat =
  require("./models/Seat");

mongoose
  .connect(
    process.env.DATABASE_URL
  )
  .then(async () => {

    const result =
      await Seat.deleteMany(
        {}
      );

    console.log(
      `${result.deletedCount} seats deleted`
    );

    process.exit();

  })
  .catch((err) => {

    console.log(err);

    process.exit();

  });