import { Navigate, useSearchParams } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import { useUser } from "../features/authentication/useUser";
import AuthorList from "../features/author/AuthorList";
import { useAuthors } from "../features/author/useAuthors";
import { useOptimistic, useState } from "react";
import Pagination from "../components/Pagination";
import AuthorOperator from "../features/author/AuthorOperator";
import AuthorDetails from "../features/author/AuthorDetails";
import Modal from "../components/Modal";

function Authors() {
  const { isAdmin } = useUser();
  const [searchParams, setSearchParams] = useSearchParams();
  const [openModal, setOpenModal] = useState(false);
  const [selectedAuthor, setSelectedAuthor] = useState(null);

  const { authors, isLoading, currentPage, totalCount, totalPages } =
    useAuthors();
  const limit = Number(searchParams.get("limit") || 10);
  const [optimisticAuthors, optimisticDeleteAuthor] = useOptimistic(
    authors,
    (curAuthors, curAuthorId) =>
      curAuthors.filter((user) => user?._id !== curAuthorId),
  );

  function handleChangePage(page) {
    searchParams.set("page", page);
    setSearchParams(searchParams);
  }

  function handleOpenModal(author) {
    setOpenModal(true);
    setSelectedAuthor(author);
  }

  function closeModal() {
    setOpenModal(false);
    setSelectedAuthor(null);
  }

  // Only admins can access this page
  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold">Authors</h1>
          <p className="text-muted-foreground">Manage your team of Authors</p>
        </div>
      </div>

      <AuthorOperator />

      {/* Authors Grid */}
      <AuthorList
        authors={optimisticAuthors}
        isLoading={isLoading}
        optimisticDeleteAuthor={optimisticDeleteAuthor}
        onShowDetails={handleOpenModal}
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handleChangePage}
        totalItems={totalCount}
        itemsPerPage={limit}
      />

      {/* Author Details */}
      <Modal isOpen={openModal} onClose={closeModal} title="Author Details">
        <AuthorDetails closeModal={closeModal} author={selectedAuthor} />
      </Modal>
    </div>
  );
}

export default Authors;
