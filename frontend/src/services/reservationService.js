import axios from "axios";

const API =
  "http://localhost:5000/api";

export const getSeats =
  async (eventId) => {

    const response =
      await axios.get(
        `${API}/seats/${eventId}`
      );

    return response.data;
};

export const reserveSeats =
  async (
    eventId,
    seats
  ) => {

    const response =
      await axios.post(
        `${API}/reservations`,
        {
          eventId,
          seats,
        }
      );

    return response.data;
};