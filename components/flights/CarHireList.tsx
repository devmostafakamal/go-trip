import CarHireCard, { CarHireData } from "./CarHireCard";

const hires: CarHireData[] = [
  {
    id: "1",
    type: "Small",
    passengers: 4,
    bags: 2,
    doors: "4-5 doors",
    image: "/img/cars/2.png",
    price: "£16",
  },
  {
    id: "2",
    type: "Medium",
    passengers: 5,
    bags: 4,
    doors: "4-5 doors",
    image: "/img/cars/2.png",
    price: "£20",
  },
  {
    id: "3",
    type: "SUV",
    passengers: 5,
    bags: 3,
    doors: "4-5 doors",
    image: "/img/cars/2.png",
    price: "£20",
  },
];

export default function CarHireList() {
  return (
    <div className="">
      <h2 className="text-lg font-semibold mb-3">
        Car hire in London Heathrow
      </h2>
      {hires.map((car) => (
        <CarHireCard key={car.id} data={car} />
      ))}
      <button className="w-full bg-gray-300 hover:bg-gray-500 hover:text-white px-4 py-2 rounded transition-colors duration-300">
        Find a car
      </button>
    </div>
  );
}
