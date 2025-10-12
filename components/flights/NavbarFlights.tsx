"use client"; // <-- MUST be the first line

import Image from "next/image";
import { AiOutlineHeart } from "react-icons/ai";
import Link from "next/link";
import { CgProfile } from "react-icons/cg";
import { RxHamburgerMenu } from "react-icons/rx";
const NavbarFlights = () => {
  return (
    <header className="bg-[#002147]  ">
      {/* <div className="max-w-[1450px] mx-auto px-4 py-4 flex justify-between items-center"> */}
      <div className="max-w-[1450px] mx-auto px-4 py-4 flex justify-between items-center">
        {/* Left: Logo & Nav */}
        <div className="flex items-center gap-6">
          <div className="py-1">
            <Link href="/">
              <Image
                src="/img/general/logo-light.svg"
                alt="logo icon"
                width={120}
                height={50}
                priority
                className="h-12 w-auto"
              />
            </Link>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4 text-gray-200 text-lg font-normal">
          <div className="xl:flex items-center gap-4 hidden ">
            <span className="cursor-pointer hover:underline">Help ?</span>

            {/* lagnguage */}
            <select className="bg-[#004f9a] rounded px-4 py-1 ">
              <option>English (UK)</option>
            </select>
            {/* currency */}
            <select className="bg-[#004f9a] rounded px-4 py-1">
              <option>GB United Kingdom • £ GBP</option>
            </select>
            <AiOutlineHeart className="text-2xl cursor-pointer" />
          </div>
          {/* <button className="bg-white text-[#003b95] px-4 py-1 rounded font-semibold text-sm hover:bg-gray-100">
            Log in
          </button> */}
          {/* Mobile view */}
          <div className="flex items-center gap-5 sm:hidden">
            <button aria-label="Profile">
              <CgProfile color="white" size={24} />
            </button>
            <button aria-label="Open menu">
              <RxHamburgerMenu size={24} />
            </button>
          </div>
          <Link href="/login">
            <button className="btn border hidden sm:block border-white text-white text-lg font-normal h-[50px] px-8 rounded-md hover:bg-white hover:text-[#1e3a8a] transition duration-200">
              Login
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default NavbarFlights;
