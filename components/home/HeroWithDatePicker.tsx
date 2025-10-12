import React from "react";

import CategoryNavbar from "./CategoryNavbar";
import Hero from "@/components/home/Hero";
import Image from "next/image";

export default function HeroWithDatePicker() {
  return (
    <div className=" relative px-4">
      {/* Background wrapper with crop */}
      <div className="absolute inset-0 h-[300px] md:h-[820px] lg:h-[780px] overflow-hidden">
        {/* <Image
          src="/img/masthead/1/bg.webp"
          alt="Masthead background"
          fill
          className="object-cover object-center"
          priority
        /> */}
        <Image
          src="/img/masthead/1/bg.webp"
          alt="Masthead background"
          fill
          className="object-cover object-center"
          priority
          placeholder="blur"
          blurDataURL="/img/masthead/1/bg.webp"
        />

        {/* overlay  color */}
        <div className="absolute inset-0 bg-black/50 z-0" />

        {/* in large bg blue */}
        <div className="hidden lg:block absolute inset-0 h-[30%] bg-[var(--nav-bg-primary)] z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20  text-textPrimary">
        {/* <div className="sticky top-0 z-20">
          <Topbar />
        </div> */}
        <CategoryNavbar />
        <Hero />
      </div>
    </div>
  );
}
