"use client";

import React, { useState } from "react";

export default function SkywardsBanner() {
  const [data] = useState(null);

  // useEffect(() => {
  //   fetch("/api/banner") // Replace with actual API URL
  //     .then((res) => res.json())
  //     .then((resData) => setData(resData))
  //     .catch((err) => console.error("Failed to load banner:", err));
  // }, []);

  // Use placeholder while data is loading
  const banner = data || {
    imageUrl: "/images/Landing-img-1.jpg",
    label: "Skywards+",
    title: "Enhance your benefits with Skywards+",
    subtitle:
      "Choose from 3 packages suited to your style as you nedded from ours",
    buttonText: "Learn more",
    buttonLink: "#",
  };

  return (
    <div
      className="relative h-[400px] md:h-[500px] bg-center bg-cover flex items-center justify-center rounded"
      style={{
        backgroundImage: `url(${banner.imageUrl})`,
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/20"></div>

      {/* Text */}
      <div className="relative z-10 text-white text-center max-w-3xl mx-auto p-6">
        <p className="uppercase text-2xl tracking-wider mb-4">{banner.label}</p>
        <h2 className="text-2xl md:text-4xl font-bold mb-4">{banner.title}</h2>
        <p className="text-xl md:text-base mb-6">{banner.subtitle}</p>

        <button
          className="bg-bgWhite text-black px-16 md:text-xl py-4 rounded  hover:bg-[var(--button-bg-secondary)] hover:text-[var(--bg-bgWhite)]
             transition-colors duration-300 text-sm w-full sm:w-auto text-center inline-block"
        >
          <a href={banner.buttonLink}>{banner.buttonText}</a>
        </button>
      </div>
    </div>
  );
}
