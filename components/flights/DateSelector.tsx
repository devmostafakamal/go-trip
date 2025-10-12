// components/flights/DateSelector.tsx

const dateOptions = [
  { date: "10 Aug - 17 Aug", price: "€292" },
  { date: "11 Aug - 18 Aug", price: "€239" },
  { date: "12 Aug - 19 Aug", price: "€118" },
  { date: "13 Aug - 20 Aug", price: "€112", active: true },
  { date: "14 Aug - 21 Aug", price: "€125" },
  { date: "15 Aug - 22 Aug", price: "€207" },
  { date: "16 Aug - 23 Aug", price: "€185" },
];

export default function DateSelector() {
  return (
    <div className=" bg-white max-w-[1450px] mx-auto">
      <div className="flex items-center overflow-x-auto space-x-2 p-4">
        {dateOptions.map((item, idx) => (
          <div
            key={idx}
            className={`min-w-[160px] p-4 rounded text-center cursor-pointer transition flex-1
              ${
                item.active
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 hover:bg-blue-100"
              }
            `}
          >
            <div className="text-sm font-medium">{item.date}</div>
            <div className="text-xs">{item.price}</div>
          </div>
        ))}
        <div className="min-w-[160px] p-[22px] rounded text-center cursor-pointer bg-gray-100 hover:bg-blue-100">
          Flexible dates
        </div>
      </div>
    </div>
  );
}
