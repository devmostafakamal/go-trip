"use client";

import { useState } from "react";
import DatePicker from "react-multi-date-picker";
import type { DateObject } from "react-multi-date-picker";
import { FaPlane, FaHotel, FaCar, FaSearch } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdArrowBackIosNew, MdOutlineArrowForwardIos } from "react-icons/md";

const FlightSearchHeader = () => {
  const pathname = usePathname();

  // ✅ Default dates
  const today = new Date();
  const [startDate, setStartDate] = useState<Date | null>(today);
  const [endDate, setEndDate] = useState<Date | null>(
    new Date(new Date().setDate(today.getDate() + 7))
  );

  // ✅ Start Date change
  const handleStartChange = (date: DateObject | Date | string | null) => {
    let newDate: Date | null = null;

    if (date instanceof Date) newDate = date;
    else if (typeof date === "string") newDate = new Date(date);
    else if (date && "toDate" in date) newDate = (date as DateObject).toDate();

    setStartDate(newDate);

    // ✅ If startDate > endDate → auto adjust
    if (newDate && endDate && newDate > endDate) {
      const nextDay = new Date(newDate);
      nextDay.setDate(newDate.getDate() + 1);
      setEndDate(nextDay);
    }
  };

  // ✅ End Date change
  const handleEndChange = (date: DateObject | Date | string | null) => {
    let newDate: Date | null = null;

    if (date instanceof Date) newDate = date;
    else if (typeof date === "string") newDate = new Date(date);
    else if (date && "toDate" in date) newDate = (date as DateObject).toDate();

    setEndDate(newDate);
  };

  // ✅ Tabs config
  const tabs = [
    {
      id: "flights",
      label: "Flights",
      route: "flights",
      icon: <FaPlane size={14} />,
    },
    {
      id: "hotels",
      label: "Hotels",
      route: "hotel",
      icon: <FaHotel size={14} />,
    },
    { id: "car", label: "Car Hire", route: "car", icon: <FaCar size={14} /> },
  ];

  return (
    <section className="bg-[#002147] text-gray-200">
      <div className="max-w-[1450px] mx-auto px-4 py-4">
        {/*  Tabs */}
        <div className="flex gap-2">
          {tabs.map((tab) => {
            const isActive = pathname.includes(tab.route);
            return (
              <Link
                key={tab.id}
                href={`/${tab.route}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition 
                  ${
                    isActive
                      ? "bg-blue-700 text-white font-semibold"
                      : "bg-[#004f9a] text-gray-200 font-semibold"
                  }`}
              >
                {tab.icon} {tab.label}
              </Link>
            );
          })}
        </div>

        {/*  Search Section */}
        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center bg-[#112946] rounded-md px-4 gap-2 py-3">
          {/* Search bar */}
          <div className="bg-[#233d5c] flex-1 flex items-center py-2 px-4 rounded-lg gap-2 w-full">
            <span className="bg-blue-700 px-3 py-2 rounded">
              <FaSearch size={16} className="text-white" />
            </span>
            <input
              type="text"
              placeholder="Dublin (DUB) - London (LGW) • 1 adult, Economy"
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-300"
            />
          </div>

          {/*  DatePickers */}
          <div className="sm:flex-1 flex gap-2 items-center justify-around sm:justify-end w-full  ">
            {/* Start Date */}
            {/* <DatePicker
              value={startDate}
              onChange={handleStartChange}
              format="ddd, DD MMM YYYY"
              inputClass="w-[150px] bg-[#233d5c] text-white text-center py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            /> */}

            {/* End Date */}
            {/* <DatePicker
              value={endDate}
              onChange={handleEndChange}
              format="ddd, DD MMM YYYY"
              minDate={startDate ?? undefined}
              inputClass="w-[150px] bg-[#233d5c] text-white text-center py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            /> */}
            {/* start date */}
            <DatePicker
              value={startDate}
              onChange={handleStartChange}
              format="ddd, DD MMM"
              render={(value, openCalendar) => (
                <div className="flex items-center gap-2">
                  {/* Prev button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (startDate) {
                        const prev = new Date(startDate);
                        prev.setDate(prev.getDate() - 1);
                        setStartDate(prev);
                      }
                    }}
                    className="p-2 bg-[#233d5c] text-white rounded hover:bg-[#2e4b6e]"
                  >
                    <MdArrowBackIosNew />
                  </button>

                  {/* Input / Calendar open trigger */}
                  <div
                    onClick={openCalendar}
                    className="flex-1 text-center  text-white px-3 py-2 rounded cursor-pointer"
                  >
                    {value || "Pick date"}
                  </div>

                  {/* Next button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (startDate) {
                        const next = new Date(startDate);
                        next.setDate(next.getDate() + 1);
                        setStartDate(next);
                      }
                    }}
                    className="p-2 bg-[#233d5c] text-white rounded hover:bg-[#2e4b6e]"
                  >
                    <MdOutlineArrowForwardIos />
                  </button>
                </div>
              )}
            />
            <div className="hidden sm:block">
              <span>.</span>
            </div>
            {/* end date */}
            <DatePicker
              value={startDate}
              onChange={handleStartChange}
              format="ddd, DD MMM"
              minDate={startDate ?? undefined}
              render={(value, openCalendar) => (
                <div className="flex items-center gap-2">
                  {/* Prev button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (startDate) {
                        const prev = new Date(startDate);
                        prev.setDate(prev.getDate() - 1);
                        setStartDate(prev);
                      }
                    }}
                    className="p-2 bg-[#233d5c] text-white rounded hover:bg-[#2e4b6e]"
                  >
                    <MdArrowBackIosNew />
                  </button>

                  {/* Input / Calendar open trigger */}
                  <div
                    onClick={openCalendar}
                    className="flex-1 text-center  text-white px-3 py-2 rounded cursor-pointer"
                  >
                    {value || "Pick date"}
                  </div>

                  {/* Next button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (startDate) {
                        const next = new Date(startDate);
                        next.setDate(next.getDate() + 1);
                        setStartDate(next);
                      }
                    }}
                    className="p-2 bg-[#233d5c] text-white rounded hover:bg-[#2e4b6e]"
                  >
                    <MdOutlineArrowForwardIos />
                  </button>
                </div>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlightSearchHeader;
