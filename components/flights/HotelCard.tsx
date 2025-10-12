// components/flights/HotelCard.tsx
import Image from "next/image";

export interface HotelData {
  id: string;
  name: string;
  location: string;
  image: string;
  price: string;
  rating: number;
  ratingOutOf: number;
  reviews: number;
  reviewLabel: string;
  stars: number;
}

export default function HotelCard({ data }: { data: HotelData }) {
  return (
    <div className="flex flex-col sm:flex-row bg-white max-w-full rounded-md overflow-hidden mb-4 box-border">
      {/* Hotel Image */}
      <div className="flex-shrink-0">
        <Image
          src={data.image}
          alt={data.name}
          width={200}
          height={200}
          className="sm:w-38 h-auto object-cover w-full"
        />
      </div>

      {/* Hotel Info */}
      <div className="flex flex-col justify-between p-4 flex-1">
        <div>
          <h3 className="text-xl font-semibold">{data.name}</h3>
          <div className="flex items-center gap-1 text-xl text-yellow-400">
            {Array.from({ length: data.stars }).map((_, idx) => (
              <span key={idx}>★</span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-lg text-gray-600">
          <span>
            {data.rating}/{data.ratingOutOf}
          </span>
          <span className="font-semibold">{data.reviewLabel}</span>
          <span>{data.reviews.toLocaleString()} reviews</span>
        </div>
      </div>
      {/* divider */}
      <div className="self-stretch w-px bg-gray-300 mx-4 hidden sm:block" />
      {/* Price & Button */}
      <div className="flex flex-col space-y-1 p-4 items-end mt-auto">
        <div className="flex gap-1 text-start  w-full items-center">
          <p className="text-lg font-semibold">{data.price}</p>
          <p className="text-sm text-gray-500">per night</p>
        </div>

        {/* Button at the bottom */}
        <div>
          <button className=" text-white text-lg px-6 py-1 rounded bg-[#002147] hover:bg-[#051036] ">
            View details
          </button>
        </div>
      </div>
    </div>
  );
}
