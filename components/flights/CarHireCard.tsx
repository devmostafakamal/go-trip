import Image from "next/image";
import { FaDoorOpen } from "react-icons/fa";

// or declare inline if not splitting
export interface CarHireData {
  id: string;
  type: string;
  passengers: number;
  bags: number;
  doors: string;
  image: string;
  price: string;
}
export default function CarHireCard({ data }: { data: CarHireData }) {
  return (
    <div className="flex items-center flex-col sm:flex-row justify-between bg-white rounded-lg  p-4 mb-4">
      {/* Left: Car Info */}
      <div className="flex justify-between w-full">
        <div>
          <div className="flex gap-4 items-center">
            <div className="">
              <h3 className="font-semibold mb-4">{data.type}</h3>
              <div className="flex gap-2 text-sm text-gray-600 flex-col">
                <div className="flex gap-2">
                  {" "}
                  <span className="bg-gray-300 rounded p-1 ">
                    👥 {data.passengers}
                  </span>
                  <span className="bg-gray-300 p-1 rounded">
                    🧳 {data.bags}
                  </span>
                </div>
                <div className="flex gap-2 items-center bg-gray-300 p-1 rounded">
                  {" "}
                  <FaDoorOpen />
                  <span>{data.doors}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          {/* Car Image */}
          <Image
            src={data.image}
            alt={data.type}
            width={160}
            height={160}
            className="w-48 h-36 object-cover"
          />
        </div>
      </div>

      <div className="self-stretch w-px bg-gray-300 mx-4" />
      {/* Right: Price & Button */}
      <div className="flex flex-col justify-between h-full mt-auto">
        <div className="mb-2 text-start  w-full">
          <span className="text-lg font-bold">{data.price}</span>
          <span className="text-sm  text-gray-500"> per day</span>
        </div>
        <button className="bg-[#002147] hover:bg-blue-700 text-white text-lg px-8 py-2 rounded whitespace-nowrap">
          View deals
        </button>
      </div>
    </div>
  );
}
