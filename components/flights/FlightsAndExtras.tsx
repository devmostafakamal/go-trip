"use client";

import { useState } from "react";
import { HiOutlineSortAscending } from "react-icons/hi";
import FiltersSidebar from "./FiltersSidebar";

function FlightsAndExtras({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Sort");

  const sortOptions = [
    "Price: Low to High",
    "Price: High to Low",
    "Rating: High to Low",
    "Newest Listings",
  ];

  const handleSelect = (option: string) => {
    setSelectedSort(option);
    setOpen(false);
    // TODO: Add your sorting logic here
  };

  return (
    <div className="min-h-[80vh] overflow-x-hidden w-full">
      <div className="flex flex-col xl:flex-row max-w-[1450px] mx-auto gap-6 pt-16  box-border ">
        <aside className="hidden xl:block xl:w-1/4 lg:w-1/3 flex-shrink-0">
          <FiltersSidebar />
        </aside>

        <main className="w-full  xl:w-3/4 flex flex-col justify-between min-w-0">
          {/* Topbar */}
          <div className="flex items-center justify-between mb-6 relative">
            <h2 className="">3,269 properties in Europe</h2>

            {/* Sort Dropdown */}
            <div className="relative inline-block">
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 px-4 py-2 rounded-3xl bg-gray-200 hover:bg-blue-600 text-gray-700 hover:text-white transition"
              >
                <HiOutlineSortAscending size={18} />
                {selectedSort}
              </button>

              {open && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                  {sortOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleSelect(option)}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-600 hover:text-white transition"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">{children}</div>

          {/* Divider + Pagination */}
          <div className="mt-6 ">
            <div className="w-full h-px bg-gray-300 my-12" />

            <div className="w-full py-6 px-4">
              <div className="flex items-center overflow-x-hidden gap-4 justify-between">
                {/* Previous */}
                <div>
                  <button
                    className="hover:text-black disabled:opacity-50 w-8 h-8 rounded-full bg-gray-300 text-gray-600 hover:bg-gray-400"
                    disabled
                  >
                    <span>&lt;</span>
                  </button>
                </div>

                {/* Pages */}
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
                  {[1, 2, 3, 4, 5].map((page) => (
                    <button
                      key={page}
                      className={`w-8 h-8 rounded-full text-sm font-medium ${
                        page === 1
                          ? "bg-blue-900 text-white"
                          : "text-gray-800 hover:bg-gray-200"
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <span className="px-2 text-gray-500">...</span>
                  <button className="w-8 h-8 rounded-full text-sm font-medium text-gray-800 hover:bg-gray-200">
                    20
                  </button>
                </div>

                {/* Next */}
                <div>
                  <button className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 hover:bg-gray-400">
                    <span>&gt;</span>
                  </button>
                </div>
              </div>

              <p className="text-sm text-gray-600 text-center mt-4">
                1 - 20 of 300+ properties found
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default FlightsAndExtras;
