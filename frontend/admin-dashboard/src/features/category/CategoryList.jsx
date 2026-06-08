import { ClipLoader } from "react-spinners";
import CategoryItem from "./CategoryItem";

function CategoryList({
  paginatedCategories,
  optimisticDeleteCategory,
  onEdit,
  isLoading,
}) {
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <ClipLoader color="hsl(221, 83%, 53%)" size={40} />
      </div>
    );
  }

  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {paginatedCategories?.map((category) => (
        <CategoryItem
          key={category._id}
          category={category}
          optimisticDeleteCategory={optimisticDeleteCategory}
          onEdit={() => onEdit(category)}
        />
      ))}
      {paginatedCategories.length === 0 && (
        <div className="col-span-full text-center py-12 text-muted-foreground">
          No categories yet. Create your first category!
        </div>
      )}
    </ul>
  );
}

export default CategoryList;
