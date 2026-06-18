import {
  Link,
} from "react-router-dom";

function EventCard({
  event,
}) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">

      <img
        src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
        alt={event.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">

        <h2 className="text-xl font-bold mb-2">
          {event.title}
        </h2>

        <p className="text-gray-600">
          {event.venue}
        </p>

        <p className="text-gray-600">
          ₹{event.price}
        </p>

        <Link
          to={`/events/${event._id}`}
          className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Book Now
        </Link>

      </div>

    </div>
  );
}

export default EventCard;