"use client";

import { useState } from "react";
import HotelCard, { HotelData } from "./HotelCard";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// Sample hotel data
const hotels: HotelData[] = [
  {
    id: "1",
    name: "Hub by Premier Inn London Covent Garden",
    location: "London",
    image: "/images/trip-5.webp",
    price: "£174",
    rating: 4.3,
    ratingOutOf: 5,
    reviews: 3098,
    reviewLabel: "Very good",
    stars: 3,
  },
  {
    id: "2",
    name: "Montcalm Royal London House, London City",
    location: "London",
    image: "/images/trip-5.webp",
    price: "£176",
    rating: 4.9,
    ratingOutOf: 5,
    reviews: 1103,
    reviewLabel: "Excellent",
    stars: 5,
  },
  {
    id: "3",
    name: "Premier Inn Heathrow Airport Terminal 4",
    location: "London",
    image: "/images/trip-5.webp",
    price: "£75",
    rating: 4.5,
    ratingOutOf: 5,
    reviews: 3882,
    reviewLabel: "Excellent",
    stars: 4,
  },
];

// Filter options
const filters = [
  "Best",
  "4 stars+",
  "3 stars+",
  "Excellent reviews",
  "Breakfast included",
  "Free",
];

export default function HotelList() {
  const [activeFilter, setActiveFilter] = useState("Best");

  // Filtering logic
  const filteredHotels = hotels.filter((hotel) => {
    if (activeFilter === "Best") return true;
    if (activeFilter === "4 stars+") return hotel.stars >= 4;
    if (activeFilter === "3 stars+") return hotel.stars >= 3;
    if (activeFilter === "Excellent reviews")
      return hotel.reviewLabel === "Excellent";
    if (activeFilter === "Breakfast included") return false; // placeholder
    if (activeFilter === "Free") return false; // placeholder
    return true;
  });

  return (
    <div className=" pt-8">
      <h2 className="text-lg font-semibold mb-3">
        London Heathrow hotel deals
      </h2>

      {/* Dynamic filter buttons */}
      <div className="flex items-center mb-4">
        {/* Left Arrow Button */}
        <button className="p-2 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 transition">
          <FaArrowLeft />
        </button>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`py-2 px-4 rounded-md text-sm font-medium transition
          ${
            activeFilter === filter
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }
        `}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Right Arrow Button */}
        <button className="p-2 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 transition">
          <FaArrowRight />
          {/* Material Icons for right arrow */}
        </button>
      </div>

      {/* Hotels list */}
      {filteredHotels.map((hotel) => (
        <HotelCard key={hotel.id} data={hotel} />
      ))}

      <button className="w-full bg-gray-300 hover:bg-gray-500 hover:text-white py-2 mt-3 rounded text-sm font-medium transition-colors duration-300">
        Explore hotels
      </button>
    </div>
  );
}
