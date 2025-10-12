import React from "react";
import Bookings from "./Bookings";

export default function Hero() {
  return (
    <div className=" ">
      <div className="max-w-[1450px] mx-auto xl:px-4">
        {/* Hero Text */}
        <div className="mt-20  text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-2  text-textPrimary">
            Find Next Place To Visit
          </h1>
          <p className="text-base md:text-lg mb-6 text-textPrimary">
            Discover amazing places at exclusive deals
          </p>
        </div>

        <Bookings />
      </div>
    </div>
  );
}
