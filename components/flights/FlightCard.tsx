import Image from "next/image";
import { FaHeart } from "react-icons/fa";

export interface FlightData {
  id: string;
  airlines: string[];
  departureTime: string;
  arrivalTime: string;
  fromCode: string;
  toCode: string;
  duration: string;
  stops: string;
  price: string;
  dealCount: number;
}

export default function FlightCard({ data }: { data: FlightData }) {
  return (
    <div className="flex flex-wrap justify-between items-end md:items-end bg-white max-w-full overflow-hidden rounded-lg p-8 lg:p-8 mt-8">
      {/* left side */}
      <div className="flex flex-col  gap-6 ">
        {data.airlines.map((logo, idx) => (
          <div
            key={idx}
            className="flex items-center gap-6 space-y-2  lg:space-x-8 p-6"
          >
            {/* Logo */}
            <Image
              src={logo}
              alt={`Airline ${idx}`}
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />

            {/* Flight Info */}
            <div className="flex items-center  gap-2 lg:gap-8 text-gray-600 text-sm">
              <div className="flex flex-col">
                <span>{data.departureTime}</span>
                <span>{data.fromCode}</span>
              </div>
              {/* flight line here */}
              <div className="flex flex-col items-center">
                <div className="flex items-center w-full max-w-[250px]">
                  {/* Left circle */}
                  <div className="h-2 w-2 rounded-full bg-gray-400" />

                  {/* Line */}
                  <div className="flex-1 h-px bg-gray-300 " />

                  {/* Right circle */}
                  <div className="h-2 w-2 rounded-full bg-gray-400" />
                </div>

                {/* Stops text */}
                <span className="text-xs text-gray-500 mt-1">{data.stops}</span>
              </div>

              <div className="flex flex-col">
                <span>{data.arrivalTime}</span>
                <span>{data.toCode}</span>
              </div>
            </div>

            {/* Duration */}
            <div className="text-gray-500 text-sm mt-2">{data.duration}</div>
          </div>
        ))}
      </div>
      {/* 🔹 Vertical divider */}
      <div className="self-stretch w-px hidden sm:block bg-gray-300 mx-4" />

      {/*   Right side  */}
      <div className="relative p-4 lg:px-8 lg:py-6 mb-4">
        {/* Heart icon at top-right */}
        <div className="absolute top-0 right-0 text-gray-400 hover:text-red-500 cursor-pointer">
          <FaHeart />
        </div>

        {/* Main card content */}
        <div className="flex justify-between items-center gap-6">
          {/* Left and Center content here... */}

          {/* Right: Price & Select */}
          <div className="flex flex-col  items-center lg:items-end">
            <span className="text-xs text-gray-400">
              {data.dealCount} deals from
            </span>
            <span className="text-lg font-bold">{data.price}</span>
            <button className="mt-1 bg-[#002147] hover:bg-blue-700 text-white text-lg  lg:px-6 lg:py-2 rounded whitespace-nowrap px-8 py-2">
              Select →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
