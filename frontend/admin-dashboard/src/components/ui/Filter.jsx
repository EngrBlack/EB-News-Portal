import { useSearchParams } from "react-router-dom";

function Filter({ field, options }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentFilter = searchParams.get(field) || options.at(0).value;
  console.log(currentFilter);

  function handleClick(e) {
    const { value } = e.target;
    searchParams.set(field, value);
    setSearchParams(searchParams);
  }

  return (
    <select
      value={currentFilter}
      onChange={handleClick}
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

export default Filter;
