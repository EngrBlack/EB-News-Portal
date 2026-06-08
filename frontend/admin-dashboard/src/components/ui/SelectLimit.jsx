import { useSearchParams } from "react-router-dom";

function SelectLimit({ field, options }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentValue = searchParams.get(field) || options.at(4).value;

  function handleChange(e) {
    const value = e.target.value;

    searchParams.set(field, value);
    searchParams.set("page", 1); // reset page

    setSearchParams(searchParams);
  }

  return (
    <select
      value={currentValue}
      onChange={handleChange}
      className="flex h-10 w-auto items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
           disabled:cursor-not-allowed disabled:opacity-50"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default SelectLimit;
