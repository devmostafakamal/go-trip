import FlightsAndExtras from "@/components/flights/FlightsAndExtras";
import HotelList from "@/components/flights/HotelCardList";
import SearchLayout from "../flights/SearchLayout";

export default function HotelPage() {
  return (
    <SearchLayout>
      <FlightsAndExtras>
        <HotelList />
      </FlightsAndExtras>
    </SearchLayout>
  );
}
