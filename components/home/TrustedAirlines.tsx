"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";

const airlineLogos = [
  "/images/Qatar_Airways_logo.svg (1) (1).png",
  "/images/Qatar_Airways_logo.svg (1) (1).png",
  "/images/Qatar_Airways_logo.svg (1) (1).png",
  "/images/Qatar_Airways_logo.svg (1) (1).png",
  "/images/Qatar_Airways_logo.svg (1) (1).png",
  "/images/Qatar_Airways_logo.svg (1) (1).png",
  "/images/Qatar_Airways_logo.svg (1) (1).png",
  "/images/Qatar_Airways_logo.svg (1) (1).png",
  "/images/Qatar_Airways_logo.svg (1) (1).png",
];

const TrustedAirlines = () => {
  return (
    <section className="max-w-[1450px] mx-auto md:pt-56 pt-30 lg:pt-40">
      <h2 className="text-center font-bold text-3xl text-gray-700">
        Trusted by 400+ airlines
      </h2>

      <div className=" px-4 mt-12">
        <Marquee
          gradient={false}
          speed={50}
          pauseOnHover={true}
          autoFill={true}
        >
          {airlineLogos.map((logo, index) => (
            <div key={index} className="mx-6 flex items-center">
              <Image
                src={logo}
                alt={`Airline Logo ${index + 1}`}
                width={100}
                height={65}
                className="object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default TrustedAirlines;
