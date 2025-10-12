"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { CgProfile } from "react-icons/cg";
import { FaHeart } from "react-icons/fa";
import { GoQuestion } from "react-icons/go";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoClose } from "react-icons/io5";

export default function Header3() {
  const [isOpen, setIsOpen] = useState(false);
  const [wasOpen, setWasOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    setWasOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setWasOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1200) {
        setIsOpen(false);
      } else {
        if (wasOpen) {
          setIsOpen(true);
        }
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [wasOpen]);

  return (
    <div className="sticky top-0 z-50 bg-white">
      <div className="text-gray-900">
        <div className="max-w-[1450px] mx-auto py-3 flex justify-between items-center">
          {/* Left: Logo */}
          <div className="py-1">
            <Link href="/">
              <Image
                src="/img/general/logo-dark.svg"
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
            <span className="text-pink-500">
              <FaHeart size={24} />
            </span>
            <span className="text-blue-700">
              <CgProfile size={24} />
            </span>
            <button className="text-gray-700" onClick={handleOpen}>
              <RxHamburgerMenu size={24} />
            </button>
          </div>

          {/* Desktop view */}
          <div className="hidden lg:flex items-center gap-16">
            {/* Flag 2 */}
            <div className="flex items-center gap-6">
              <span className="text-xl font-medium text-blue-700">EUR</span>
              <Image
                src="/img/general/irelarng-flag.png"
                alt=""
                width={25}
                height={25} // ✅ square size fixes aspect ratio issue
                priority
                className="rounded-full"
              />
              <span className="text-blue-700">
                <GoQuestion size={25} />
              </span>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-4">
                {/* Sign Up */}
                <Link href="/signup">
                  <button className="btn bg-blue-700 text-white text-sm font-medium h-[50px] px-8 rounded-md hover:bg-blue-500 transition duration-200">
                    Sign Up
                  </button>
                </Link>

                {/* Login */}
                <Link href="/login">
                  <button className="btn border border-blue-700 text-blue-700 text-sm font-medium h-[50px] px-8 rounded-md hover:bg-blue-700 hover:text-white transition duration-200">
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
          <div className="absolute top-0 left-0 w-72 h-full bg-white text-gray-900 shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold ">Menu</h2>
              <button onClick={handleClose} className="text-gray-700">
                <IoClose size={28} />
              </button>
            </div>

            <nav className="flex flex-col gap-4">
              <Link
                href="/"
                onClick={handleClose}
                className="hover:text-blue-700"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={handleClose}
                className="hover:text-blue-700"
              >
                About
              </Link>
              <Link
                href="/services"
                onClick={handleClose}
                className="hover:text-blue-700"
              >
                Services
              </Link>
              <Link
                href="/contact"
                onClick={handleClose}
                className="hover:text-blue-700"
              >
                Contact
              </Link>
              <Link
                href="/login"
                onClick={handleClose}
                className="hover:text-blue-700"
              >
                Login
              </Link>
              <Link
                href="/signup"
                onClick={handleClose}
                className="hover:text-blue-700"
              >
                Sign Up
              </Link>
            </nav>
          </div>
        </div>
      </div>{" "}
    </div>
  );
}
