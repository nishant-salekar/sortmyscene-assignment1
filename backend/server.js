require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const seatRoutes = require("./routes/seatRoutes");
const reservationRoutes = require("./routes/reservationRoutes");

const releaseExpiredReservations = require(
  "./controllers/cleanupController"
);

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.use("/api/events", eventRoutes);

app.use("/api/seats", seatRoutes);

app.use(
  "/api/reservations",
  reservationRoutes
);

// Home Route
app.get("/", (req, res) => {
  res.send(
    "SortMyScene API Running"
  );
});

// Auto Release Expired Reservations
setInterval(() => {
  releaseExpiredReservations();
}, 60000); // Runs every 1 minute

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running on ${PORT}`
  );
});