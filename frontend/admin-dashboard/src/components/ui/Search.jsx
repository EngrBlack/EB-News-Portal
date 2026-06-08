import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";

function Search({ field = "search" }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [value, setValue] = useState(searchParams.get(field) || "");

  // debounce (important!)
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (value) searchParams.set(field, value);
      else searchParams.delete(field);

      searchParams.set("page", 1);
      setSearchParams(searchParams);
    }, 500);

    return () => clearTimeout(timeout);
  }, [value]);

  return (
    <div className="relative flex-1 basis-1/2">
      <FiSearch
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        size={18}
      />
      <input
        type="text"
        placeholder="Search articles..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="input-field pl-10"
      />
    </div>
  );
}

export default Search;
