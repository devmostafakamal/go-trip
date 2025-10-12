// components/flights/FlightCardList.tsx

import FlightCard, { FlightData } from "./FlightCard";

const flights: FlightData[] = [
  {
    id: "1",
    airlines: ["/img/flightIcons/1.png", "/img/flightIcons/2.png"],
    departureTime: "14:00",
    arrivalTime: "22:00",
    fromCode: "SAW",
    toCode: "STN",
    duration: "4h 05m",
    stops: "Nonstop",
    price: "£133",
    dealCount: 11,
  },
  {
    id: "2",
    airlines: ["/img/flightIcons/1.png", "/img/flightIcons/2.png"],
    departureTime: "14:00",
    arrivalTime: "22:00",
    fromCode: "SAW",
    toCode: "STN",
    duration: "4h 05m",
    stops: "Nonstop",
    price: "£133",
    dealCount: 11,
  },
  {
    id: "3",
    airlines: ["/img/flightIcons/1.png", "/img/flightIcons/2.png"],
    departureTime: "14:00",
    arrivalTime: "22:00",
    fromCode: "SAW",
    toCode: "STN",
    duration: "4h 05m",
    stops: "Nonstop",
    price: "£133",
    dealCount: 11,
  },
  {
    id: "4",
    airlines: ["/img/flightIcons/1.png", "/img/flightIcons/2.png"],
    departureTime: "14:00",
    arrivalTime: "22:00",
    fromCode: "SAW",
    toCode: "STN",
    duration: "4h 05m",
    stops: "Nonstop",
    price: "£133",
    dealCount: 11,
  },
  {
    id: "5",
    airlines: ["/img/flightIcons/1.png", "/img/flightIcons/2.png"],
    departureTime: "14:00",
    arrivalTime: "22:00",
    fromCode: "SAW",
    toCode: "STN",
    duration: "4h 05m",
    stops: "Nonstop",
    price: "£133",
    dealCount: 11,
  },
];

export default function FlightCardList() {
  return (
    <div className="">
      {flights.map((flight) => (
        <FlightCard key={flight.id} data={flight} />
      ))}
    </div>
  );
}
