import Footer from "@/components/footers/Footer";

import Header3 from "@/components/headers/Header3";
import React from "react";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header3 />
      <div className="bg-[#e5f0fd] min-h-screen flex items-center justify-center px-4 py-25">
        <div className="max-w-md sm:max-w-lg lg:max-w-2xl xl:max-w-2xl w-full">
          {children}
        </div>
      </div>

      <Footer />
    </>
  );
}
