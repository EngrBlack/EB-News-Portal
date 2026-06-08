import Filter from "../../components/ui/Filter";
import Search from "../../components/ui/Search";
import SelectLimit from "../../components/ui/SelectLimit";
import SortBy from "../../components/ui/SortBy";

function ArticleOperator() {
  return (
    <div className="card p-4">
      <div className=" flex flex-col md:flex-row gap-4">
        <Search />
        <div className="flex-1 flex gap-4">
          <Filter
            field={"status"}
            options={[
              { value: "draft", label: "Draft" },
              { value: "pending", label: "Pending" },
              { value: "published", label: "Published" },
            ]}
          />
          <SortBy
            field="sortBy"
            options={[
              { value: "createdAt-desc", label: "Newest First" },
              { value: "createdAt-asc", label: "Oldest First" },
            ]}
          />
          <SelectLimit
            field="limit"
            options={Array.from({ length: 10 }, (_, i) => ({
              value: i + 1,
              label: i + 1,
            }))}
          />
        </div>
      </div>
    </div>
  );
}

export default ArticleOperator;
