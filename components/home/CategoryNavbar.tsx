"use client";

import React, { useState } from "react";
import { tabItems } from "./TabItems";

export default function CategoryNavbar() {
  const [activeTab, setActiveTab] = useState(1);
  const activeItem = tabItems.find((item) => item.id === activeTab);
  const HandleCategoryuButtons = (buttonId: number) => {
    setActiveTab(buttonId);
    console.log(buttonId);
  };
  return (
    <div className=" max-w-[1450px] mx-auto xl:px-4">
      <div className=" flex  py-5">
        {tabItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => HandleCategoryuButtons(id)}
              className={`hidden  md:flex items-center gap-2 px-1  sm:px-2 md:px-4 py-1 md:py-2 mx-1 rounded-full ease-in-out duration-200  cursor-pointer 
              ${isActive ? "text-textPrimary  border" : "text-textPrimary  "}
            `}
            >
              <span className="flex items-center gap-2">
                <Icon className="text-sm md:text-xl" />
                <span className="text-sm">{label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div className="py-6  hidden md:block">
          <h1 className="text-4xl font-extrabold text-textPrimary">
            {activeItem.heading}
          </h1>
          <p className="text-lg text-textPrimary mt-2">
            {activeItem.subheading}
          </p>
        </div>
      )}
    </div>
  );
}
