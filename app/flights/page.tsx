import FlightsAndExtras from "@/components/flights/FlightsAndExtras";
import FlightCardList from "@/components/flights/FlightCardList";
import SearchLayout from "./SearchLayout";

export default function FlightsPage() {
  return (
    <SearchLayout>
      <FlightsAndExtras>
        <FlightCardList />
      </FlightsAndExtras>
    </SearchLayout>
  );
}
