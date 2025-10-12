"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { CgProfile } from "react-icons/cg";
import { FaHeart } from "react-icons/fa";
import { GoQuestion } from "react-icons/go";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoClose } from "react-icons/io5";
import { usePathname } from "next/navigation";

export default function Header2() {
  const [isOpen, setIsOpen] = useState(false);
  const [wasOpen, setWasOpen] = useState(false); // remember state
  const pathname = usePathname();
  // track when user opens/closes manually
  const handleOpen = () => {
    setIsOpen(true);
    setWasOpen(true); // remember that it was open
  };

  const handleClose = () => {
    setIsOpen(false);
    setWasOpen(false); // user closed manually → don't reopen
  };
  useEffect(() => {
    handleClose();
  }, [pathname]);

  // 🖥️ Resize listener
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1200) {
        // big screen → always close
        setIsOpen(false);
      } else {
        // small screen again → restore previous state
        if (wasOpen) {
          setIsOpen(true);
        }
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [wasOpen]);

  return (
    <div className="sticky top-0 z-50 bg-[#1e3a8a]">
      <div className="text-textPrimary">
        <div className="max-w-[1450px] mx-auto py-3 px-4 flex justify-between items-center">
          {/* Left: Logo */}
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

          {/* Mobile view */}
          <div className="flex items-center gap-5 lg:hidden">
            <button aria-label="Favorites">
              <FaHeart size={24} />
            </button>
            <button aria-label="Profile">
              <CgProfile color="white" size={24} />
            </button>
            <button aria-label="Open menu" onClick={handleOpen}>
              <RxHamburgerMenu size={24} />
            </button>
          </div>

          {/* Desktop view */}
          <div className="hidden lg:flex items-center gap-16">
            {/* Flag */}
            {/* Flag */}
            <div className="flex items-center gap-6">
              <span className="text-xl font-medium">EUR</span>
              <Image
                src="/img/general/irelarng-flag.png"
                alt=""
                width={25}
                height={25} // ✅ Square (fixes aspect ratio)
                priority
                className="rounded-full"
              />
              <span>
                <GoQuestion size={25} />
              </span>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-4">
                {/* Sign Up */}
                <Link href="/signup">
                  <button className="btn bg-white text-[#1e3a8a] text-sm font-medium h-[50px] px-8 rounded-md hover:bg-[#dbeafe] transition duration-200">
                    Sign Up
                  </button>
                </Link>

                {/* Login */}
                <Link href="/login">
                  <button className="btn border border-white text-white text-sm font-medium h-[50px] px-8 rounded-md hover:bg-white hover:text-[#1e3a8a] transition duration-200">
                    Login
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar (Mobile - Left side) */}
        <div
          className={`fixed inset-0 z-50 transform transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={handleClose}
          ></div>

          {/* Sidebar */}
          <div className="absolute top-0 left-0 w-72 h-full bg-white text-black shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold ">Menu</h2>
              <button onClick={handleClose}>
                <IoClose size={28} />
              </button>
            </div>

            <nav className="flex flex-col gap-4">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/login">Login</Link>
              <Link href="/signup">Sign Up</Link>
            </nav>
          </div>
        </div>
      </div>{" "}
    </div>
  );
}
