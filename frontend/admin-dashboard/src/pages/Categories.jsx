import { useOptimistic, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import Modal from "../components/Modal";
import Pagination from "../components/Pagination";
import CategoryList from "../features/category/CategoryList";
import CategoryOperation from "../features/category/CategoryOperation";
import CreateEditCategoryForm from "../features/category/CreateEditCategoryForm";
import { useCategories } from "./../features/category/useCategories";

export default function Categories() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const { categories, isLoading, totalCount, totalPages, currentPage } =
    useCategories();
  const limit = Number(searchParams.get("limit") || 6);

  const [optimisticCategories, optimisticDeleteCategory] = useOptimistic(
    categories,
    (curCategories, categoryId) =>
      curCategories.filter((category) => category._id !== categoryId),
  );

  const handleOpenModal = (category) => {
    setSelectedCategory(category);
    setOpenModal(true);
  };

  const closeModal = () => {
    setOpenModal(false);
    setSelectedCategory(null);
  };

  // Pagination
  function handlePageChange(page) {
    searchParams.set("page", page);
    setSearchParams(searchParams);
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold">Categories</h1>
          <p className="text-muted-foreground">
            Organize your articles by category
          </p>
        </div>
        <button onClick={() => setOpenModal(true)} className="btn-primary">
          <FiPlus size={18} />
          New Category
        </button>
      </div>

      {/* <SearchSortFilter /> */}
      <CategoryOperation />

      {/* Categories Grid */}
      <CategoryList
        optimisticDeleteCategory={optimisticDeleteCategory}
        paginatedCategories={optimisticCategories}
        onEdit={handleOpenModal}
        isLoading={isLoading}
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        totalItems={totalCount}
        itemsPerPage={limit}
      />

      <Modal
        isOpen={openModal}
        onClose={closeModal}
        title={selectedCategory ? "Edit Category" : "New Category"}
      >
        <CreateEditCategoryForm
          closeModal={closeModal}
          category={selectedCategory}
        />
      </Modal>
    </div>
  );
}
