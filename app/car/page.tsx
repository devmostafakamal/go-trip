import FlightsAndExtras from "@/components/flights/FlightsAndExtras";
import CarHireList from "@/components/flights/CarHireList";
import SearchLayout from "../flights/SearchLayout";

export default function CarPage() {
  return (
    <SearchLayout>
      <FlightsAndExtras>
        <CarHireList />
      </FlightsAndExtras>
    </SearchLayout>
  );
}
