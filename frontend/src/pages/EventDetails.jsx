import {
  useParams,
} from "react-router-dom";

import toast from "react-hot-toast";

import {
  useEffect,
  useState,
} from "react";

import {
  getSeats,
  reserveSeats,
} from "../services/reservationService";

function EventDetails() {

  const { id } =
    useParams();

  const [seats, setSeats] =
    useState([]);

  const [
    selectedSeats,
    setSelectedSeats,
  ] = useState([]);

  useEffect(() => {

    // eslint-disable-next-line react-hooks/immutability
    fetchSeats();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchSeats =
    async () => {

      try {

        const data =
          await getSeats(id);

        setSeats(data);

      } catch (error) {

        console.log(error);

      }

    };

  const handleSeatClick =
    (seatNumber) => {

      setSelectedSeats(
        (prev) =>
          prev.includes(
            seatNumber
          )
            ? prev.filter(
                (seat) =>
                  seat !==
                  seatNumber
              )
            : [
                ...prev,
                seatNumber,
              ]
      );

    };

  const handleReserve =
    async () => {

      console.log({
        eventId: id,
        seats: selectedSeats,
        userId:
          "6852ab1d7c8e9f1234567890",
      });

      try {

        await reserveSeats(
          id,
          selectedSeats,
        );

        toast.success(
          "Seats Reserved"
        );

        fetchSeats();

        setSelectedSeats(
          []
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Reservation Failed"
        );

      }

    };

  return (
    <div className="p-10">

      <h1 className="text-4xl font-bold mb-4">

        Select Seats

      </h1>

      <div className="flex gap-6 mb-8">

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gray-500 rounded"></div>
          <span>Available</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-green-500 rounded"></div>
          <span>Selected</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-red-500 rounded"></div>
          <span>Reserved</span>
        </div>

      </div>

      <div className="bg-black text-white text-center py-3 rounded-lg mb-8">

        SCREEN

      </div>

      <div className="grid grid-cols-5 gap-4 mb-8">

        {seats.map(
          (seat) => (

            <button
              key={
                seat._id
              }
              disabled={
                seat.status ===
                "reserved"
              }
              onClick={() =>
                handleSeatClick(
                  seat.seatNumber
                )
              }
              className={`p-4 rounded-lg text-white ${
                seat.status ===
                "reserved"
                  ? "bg-red-500"
                  : selectedSeats.includes(
                      seat.seatNumber
                    )
                  ? "bg-green-500"
                  : "bg-gray-500"
              }`}
            >
              {
                seat.seatNumber
              }
            </button>

          )
        )}

      </div>

      <button
        onClick={
          handleReserve
        }
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Reserve Seats
      </button>

    </div>
  );
}

export default EventDetails;