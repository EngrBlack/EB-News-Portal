import { useSearchParams } from "react-router-dom";

function SortBy({ field, options }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentValue = searchParams.get(field) || options.at(0).value;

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
      className="select-field"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default SortBy;
