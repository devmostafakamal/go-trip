import NavbarFlights from "@/components/flights/NavbarFlights";
import Footer from "@/components/footers/Footer";
import FiltersSidebar from "@/components/flights/FiltersSidebar";
import FlightSearchHeader from "@/components/flights/SearchHeader";

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex ">
      {/* Sidebar */}

      {/* Main Content */}
      <div className="flex-1 flex flex-col ">
        {/* Topbar */}
        <NavbarFlights />
        <FlightSearchHeader />

        {/* Page-specific content */}
        <main className="p-4 bg-[#f5f5f5] ">{children}</main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
