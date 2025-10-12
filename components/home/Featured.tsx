import Image from "next/image";
import React from "react";

const destinations = [
  {
    country: "United Arab Emirates",
    city: "Dubai",
    price: "EUR 669",
    classType: "Economy",
    image: "/images/trip-4.webp",
  },
  {
    country: "Seychelles",
    city: "Mahe",
    price: "EUR 929",
    classType: "Economy",
    image: "/images/trip-4.webp",
  },
  {
    country: "Vietnam",
    city: "Ho Chi Minh City",
    price: "EUR 1115",
    classType: "Economy",
    image: "/images/trip-5.webp",
  },
  {
    country: "Maldives",
    city: "Malé",
    price: "EUR 3075",
    classType: "Business",
    image: "/images/trip-5.webp",
  },
  {
    country: "United Arab Emirates",
    city: "Dubai",
    price: "EUR 3715",
    classType: "Business",
    image: "/images/trip-4.webp",
  },
  {
    country: "Mauritius",
    city: "Mauritius",
    price: "EUR 3995",
    classType: "Business",
    image: "/images/trip-5.webp",
  },
];
function Featured() {
  return (
    <div className=" max-w-[1450px] mx-auto  pb-30">
      {/*Featured destinations start  */}
      <div className="px-4">
        <section className="pt-30 bg-bgWhite ">
          <h2 className="text-3xl font-bold text-center text-gray2 mb-12">
            Featured destinations from Dublin{" "}
          </h2>

          <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 gap-6 py-8 ">
            {destinations.map((dest, index) => (
              <div
                key={index}
                className="rounded shadow-md overflow-hidden bg-bgWhite transition-shadow duration-300 hover:shadow-lg"
              >
                {/* Image Wrapper */}
                <div className="overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.city}
                    width={500}
                    height={300}
                    className="w-full h-45 object-cover transition-transform duration-500 ease-in-out hover:scale-105"
                    quality={60} // reduce size
                  />
                </div>

                {/* Content */}
                <div className="p-6 text-center">
                  <p className="text-sm uppercase text-gray-500">
                    {dest.country}
                  </p>
                  <h3 className="text-lg font-bold">{dest.city}</h3>
                  <p className="text-sm text-gray-600">
                    Book {dest.classType} Class Return until 21 Aug 25
                  </p>
                  <p className=" font-semibold mt-2">from {dest.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 md:flex flex-col items-center hidden gap-2 text-sm text-gray-600">
            <div className="flex flex-col md:flex-row  items-center justify-between  gap-5 ">
              <a href="#" className=" hover:underline text-xl">
                Explore more destinations &gt;
              </a>
              <button
                className="border-2 border-button-border1  px-14 py-4 rounded-lg  text-xl 
             bg-bgWhite text-black
             hover:bg-[var(--button-bg-secondary)] hover:text-[var(--bg-bgWhite)]
             transition-colors duration-300 whitespace-nowrap"
              >
                See more fares
              </button>

              <a href="#" className=" hover:underline text-xl">
                Be inspired by our route map &gt;
              </a>
            </div>

            <p className="text-sm mt-2">*Terms and conditions apply</p>
          </div>
        </section>
      </div>
      {/* Featured destinations end  */}
    </div>
  );
}

export default Featured;
