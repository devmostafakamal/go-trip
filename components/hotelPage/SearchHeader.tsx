"use client";
import React, { useState } from "react";

const SearchHeader: React.FC = () => {
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("2025-09-08");
  const [checkOut, setCheckOut] = useState("2025-09-17");
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ destination, checkIn, checkOut, guests, rooms });
  };

  return (
    <div className="max-w-[1450px] mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 text-white p-4 rounded-lg shadow-lg"
      >
        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="w-full md:w-1/3">
            <label
              htmlFor="destination"
              className="block text-sm font-medium text-gray-300"
            >
              Where do you want to stay?
            </label>
            <input
              type="text"
              id="destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Enter destination or hotel name"
              className="mt-1 p-2 w-full border border-gray-600 rounded-md bg-gray-700 text-white"
            />
          </div>
          <div className="w-full md:w-1/6">
            <label
              htmlFor="check-in"
              className="block text-sm font-medium text-gray-300"
            >
              Check-in
            </label>
            <input
              type="date"
              id="check-in"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="mt-1 p-2 w-full border border-gray-600 rounded-md bg-gray-700 text-white"
            />
          </div>
          <div className="w-full md:w-1/6">
            <label
              htmlFor="check-out"
              className="block text-sm font-medium text-gray-300"
            >
              Check-out
            </label>
            <input
              type="date"
              id="check-out"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="mt-1 p-2 w-full border border-gray-600 rounded-md bg-gray-700 text-white"
            />
          </div>
          <div className="w-full md:w-1/6">
            <label
              htmlFor="guests-rooms"
              className="block text-sm font-medium text-gray-300"
            >
              Guests and rooms
            </label>
            <select
              id="guests-rooms"
              value={`${guests} adults, ${rooms} room`}
              onChange={(e) => {
                const [g, r] = e.target.value.split(" ");
                setGuests(parseInt(g));
                setRooms(parseInt(r));
              }}
              className="mt-1 p-2 w-full border border-gray-600 rounded-md bg-gray-700 text-white"
            >
              <option>2 adults, 1 room</option>
              <option>1 adult, 1 room</option>
              <option>2 adults, 2 rooms</option>
            </select>
          </div>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="mt-4 flex space-x-4">
            <label className="inline-flex items-center">
              <input type="checkbox" className="form-checkbox text-blue-600" />
              <span className="ml-2 text-sm">Free cancellation</span>
            </label>
            <label className="inline-flex items-center">
              <input type="checkbox" className="form-checkbox text-blue-600" />
              <span className="ml-2 text-sm">4 stars</span>
            </label>
            <label className="inline-flex items-center">
              <input type="checkbox" className="form-checkbox text-blue-600" />
              <span className="ml-2 text-sm">3 stars</span>
            </label>
          </div>
          <div className="w-full md:w-1/6">
            <button
              type="submit"
              className="mt-6 md:mt-0 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md"
            >
              Search hotels &gt;
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchHeader;
