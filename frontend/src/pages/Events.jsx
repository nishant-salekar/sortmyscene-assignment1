import {
  useEffect,
  useState,
} from "react";

import {
  getEvents,
} from "../services/eventService";

import EventCard from "../components/EventCard";

function Events() {

  const [events, setEvents] =
    useState([]);

  useEffect(() => {

    // eslint-disable-next-line react-hooks/immutability
    fetchEvents();

  }, []);

  const fetchEvents =
    async () => {

      try {

        const data =
          await getEvents();

        setEvents(data);

      } catch (error) {

        console.log(error);

      }

    };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center mb-10">

        Events

      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {events.map(
          (event) => (
            <EventCard
              key={
                event._id
              }
              event={event}
            />
          )
        )}

      </div>

    </div>
  );
}

export default Events;