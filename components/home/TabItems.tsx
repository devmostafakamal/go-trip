import { FaBed, FaCar, FaPlane } from "react-icons/fa";
import { MdHotel } from "react-icons/md";

export const tabItems = [
  {
    id: 1,
    label: "Stays",
    icon: FaBed,
    heading: "Discover your next stay",
    subheading: "Find amazing places to stay around the world",
  },
  {
    id: 2,
    label: "Flights",
    icon: FaPlane,
    heading: "Discover your next flight",
    subheading: "Discover your next dream destination",
  },
  {
    id: 3,
    label: "Flight+Hotel",
    icon: MdHotel,
    heading: "Book flight and hotel together",
    subheading: "Bundle and save with exclusive travel deals",
  },
  {
    id: 4,
    label: "Car rental",
    icon: FaCar,
    heading: "Find your perfect ride",
    subheading: "Rent a car easily for your next adventure",
  },
];
