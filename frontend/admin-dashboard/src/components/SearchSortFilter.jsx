import Filter from "./ui/Filter";
import Search from "./ui/Search";
import SortBy from "./ui/SortBy";

function SearchSortFilter() {
  return (
    <div className="card p-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <Search />
        <div className="flex gap-2">
          <SortBy
            field="sortBy"
            options={[
              { value: "createdAt-desc", label: "Newest First" },
              { value: "createdAt-asc", label: "Oldest First" },
            ]}
          />

          {/* <Filter
            field="status"
            options={[
              { value: "active", label: "Active" },
              { value: "inactive", label: "Inactive" },
            ]}
          /> */}
        </div>
      </div>
    </div>
  );
}

export default SearchSortFilter;
