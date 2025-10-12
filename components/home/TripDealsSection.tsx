"use client";
import Image from "next/image";
const deals = [
  {
    image: "/images/trip-2.png",
    title: "All-inclusives",
    description: "Flights, hotel, savings and perks — all included.",
  },
  {
    image: "/images/trip-img.jpg",
    title: "Cruises",
    description: "Save big on a flight + cruise package or just a cruise.",
  },
  {
    image: "/images/trip-img.jpg",
    title: "Family vacations",
    description: "Bundle flights + hotel together for big family savings.",
  },
  {
    image: "/images/trip-img.jpg",
    title: "Hotel deals",
    description: "Unlock up to 20% off hotels. Plus, earn points & tiles.",
  },
  {
    image: "/images/trip-img.jpg",
    title: "Car rental deals",
    description:
      "Drive off with up to 30% off, all while earning points & tiles.",
  },
  {
    image: "/images/trip-img.jpg",
    title: "Trip activities",
    description:
      "Book trip activities and earn points & tiles while you're at it.",
  },
];

export default function TripDealsSection() {
  return (
    <section className="bg-bgWhite">
      <div className="max-w-[1450px] pt-30 py-12 px-4 mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray2">
            Packages, trip deals and more.
          </h2>
          <p className="text-gray-600 mt-4 text-xl">
            Bundle and save or add extras as you go.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 py-8">
          {deals.map((deal, index) => (
            <div
              key={index}
              className="rounded-lg overflow-hidden shadow-sm transition-shadow duration-300 ease-in-out flex flex-col bg-bgWhite"
            >
              <div className="overflow-hidden">
                <Image
                  src={deal.image}
                  alt={deal.title}
                  width={500}
                  height={300}
                  className="w-full h-56 object-cover transition-transform duration-500 ease-in-out hover:scale-105"
                />
              </div>

              <div className="flex-1 py-6 px-4 flex flex-col gap-4 text-center">
                <h3 className="text-2xl font-bold text-dark-2">{deal.title}</h3>
                <p className="text-gray-600 mt-1 text-[18px]">
                  {deal.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
