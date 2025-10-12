// components/flights/FiltersSidebar.tsx

export default function FiltersSidebar() {
  return (
    <div className="space-y-6 p-4 bg-white rounded shadow-md mb-20">
      {/* Stops */}
      <div className="px-4 py-5 border-b border-gray-300">
        <FilterGroup title="Stops">
          <Checkbox label="Nonstop" count={92} />
          <Checkbox label="1 Stop" count={45} />
          <Checkbox label="2+ Stops" count={21} />
        </FilterGroup>
      </div>

      {/* Cabin */}
      <div className="px-4 py-5  border-b border-gray-300">
        <FilterGroup title="Cabin">
          <Checkbox label="Basic Economy" count={92} />
          <Checkbox label="Economy" count={72} />
          <Checkbox label="Mixed" count={62} />
        </FilterGroup>
      </div>

      {/* Price Range */}
      <div className="px-4 pt-4 pb-8  border-b border-gray-300 ">
        <h3 className="font-semibold mb-2">Price</h3>
        <input
          type="range"
          min={0}
          max={500}
          className="w-full"
          // onChange handler add
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>$0</span>
          <span>$500</span>
        </div>
      </div>

      {/* Airlines */}
      <div className="px-4 py-5  border-b border-gray-300">
        <FilterGroup title="Airlines">
          <Checkbox label="Air France" count={92} />
          <Checkbox label="Aer Lingus" count={45} />
          <Checkbox label="Air Canada" count={21} />
          <Checkbox label="Air Europa" count={21} />
          <Checkbox label="Turkish Airlines" count={21} />
          <Checkbox label="SkyTeam" count={45} />
          <Checkbox label="Star Alliance" count={21} />
        </FilterGroup>
      </div>

      {/* Departing from */}
      <div className="px-4 py-5  border-b border-gray-300">
        <FilterGroup title="Departing from">
          <Checkbox label="BOS Boston" count={92} />
          <Checkbox label="PVD Providence" count={45} />
        </FilterGroup>
      </div>

      {/* Arriving at */}
      <div className="px-4 py-5">
        <FilterGroup title="Arriving at">
          <Checkbox label="LCY London" count={92} />
          <Checkbox label="LGW London" count={45} />
        </FilterGroup>
      </div>
    </div>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Checkbox({ label, count }: { label: string; count: number }) {
  return (
    <label className="flex items-center space-x-2 cursor-pointer text-gray-700">
      <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
      <span className="flex-1">{label}</span>
      <span className="text-xs text-gray-400">{count}</span>
    </label>
  );
}
