"use client";

import React, { useState } from "react";
import { tabItems } from "./TabItems";
import Link from "next/link";
import DatePicker, { DateObject } from "react-multi-date-picker";
import "react-multi-date-picker/styles/layouts/mobile.css";

export default function Bookings() {
  const [activeTab, setActiveTab] = useState(tabItems[0].id);

  // Depart & Return alada state
  const [departDate, setDepartDate] = useState<DateObject | null>(null);
  const [returnDate, setReturnDate] = useState<DateObject | null>(null);

  return (
    <div className="bg-bgWhite shadow-sm rounded-xl ">
      <div className="p-6 ">
        {/* Tabs */}
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap py-5 gap-2">
            {tabItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-3 py-2 md:px-4 md:py-2 rounded-lg border transition-all duration-300 ${
                  activeTab === id
                    ? "bg-blue-600 text-gray-100 border-blue-600"
                    : "bg-gray-100 text-gray-800 border border-inputBorder hover:bg-gray-200"
                }`}
              >
                <Icon className="text-sm md:text-xl" />
                <span className="text-sm">{label}</span>
              </button>
            ))}
          </div>

          <div className="hidden lg:flex gap-3 text-sm">
            <Link
              href="/multicity-search"
              className="text-blue-600 underline hover:text-blue-800"
            >
              Multicity Search
            </Link>
            <Link
              href="/hire-car"
              className="text-blue-600 underline hover:text-blue-800"
            >
              Hire a Car
            </Link>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {/* Fare */}
          <div>
            <label className="block mb-1 font-medium text-gray1">Fare</label>
            <select className="text-gray1 w-full border border-inputBorder pl-4 pr-10 py-3 rounded-md cursor-pointer shadow-sm bg-bgWhite">
              <option>Return trip</option>
              <option>One way</option>
            </select>
          </div>

          {/* From */}
          <div>
            <label className="block mb-1 font-medium text-gray1">From</label>
            <input
              type="text"
              placeholder="Type 3 letters..."
              className="w-full border border-inputBorder pl-4 pr-4 py-3 rounded-md shadow-sm bg-bgWhite placeholder-gray1"
            />
          </div>

          {/* To */}
          <div>
            <label className="block mb-1 font-medium text-gray1">To</label>
            <input
              type="text"
              placeholder="Type 3 letters..."
              className="w-full border border-inputBorder pl-4 pr-4 py-3 rounded-md shadow-sm bg-bgWhite placeholder-gray1"
            />
          </div>
        </div>

        {/* Date pickers + selects */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 relative">
          {/* Depart */}
          <div>
            <label className="block mb-1 font-medium text-gray1">Depart</label>
            <DatePicker
              range
              numberOfMonths={2}
              disableMonthPicker
              disableYearPicker
              value={[departDate, returnDate]}
              onChange={(values) => {
                const [start, end] = values as [
                  DateObject | null,
                  DateObject | null
                ];
                setDepartDate(start);
                setReturnDate(end);
              }}
              minDate={new DateObject()}
              placeholder="Select depart"
              containerClassName="w-full"
              render={(value, openCalendar) => (
                <div
                  onClick={openCalendar}
                  className="text-gray1 w-full border border-inputBorder rounded-md px-4 py-3 cursor-pointer shadow-sm bg-bgWhite"
                >
                  {departDate
                    ? departDate.format("DD/MM/YYYY") // ✅ desired format
                    : "Select depart"}
                </div>
              )}
            />
          </div>
          {/* Return */}
          <div>
            <label className="block mb-1 font-medium text-gray1">Return</label>
            <DatePicker
              value={returnDate}
              onChange={(val) => setReturnDate(val as DateObject)}
              numberOfMonths={2}
              disableMonthPicker
              disableYearPicker
              minDate={departDate || new DateObject()}
              placeholder="Select return"
              format="DD/MM/YYYY" // ✅ here
              inputClass="text-gray1 w-full border border-inputBorder rounded-md px-4 py-3 focus:outline-none cursor-pointer shadow-sm bg-bgWhite"
              containerClassName="w-full"
            />
          </div>

          {/* Travel Class */}
          <div>
            <label className="block mb-1 font-medium text-gray1">
              Travel Class
            </label>
            <select className="text-gray1 w-full border border-inputBorder pl-4 pr-10 py-3 rounded-md cursor-pointer shadow-sm bg-bgWhite">
              <option>Economy</option>
              <option>Premium Economy</option>
              <option>Business</option>
              <option>First Class</option>
            </select>
          </div>

          {/* Passengers */}
          <div>
            <label className="block mb-1 font-medium text-gray1">
              Select Passengers
            </label>
            <select className="text-gray1 w-full border border-inputBorder pl-4 pr-10 py-3 rounded-md cursor-pointer shadow-sm bg-bgWhite">
              <option>1 adult</option>
              <option>2 adults</option>
              <option>3 adults</option>
              <option>4 adults</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
