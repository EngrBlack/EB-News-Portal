import { Navigate, useSearchParams } from "react-router-dom";
import UserList from "../features/user/UserList";
import UserOperation from "../features/user/UserOperation";
import { useUsers } from "../features/user/useUsers";
import Pagination from "./../components/Pagination";
import { useOptimistic, useState } from "react";
import { useUser } from "../features/authentication/useUser";
import Modal from "../components/Modal";
import UpdateForm from "../features/user/UpdateForm";

function Users() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedUser, setSelectedUser] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const { isAdmin } = useUser();
  const { users, isLoading, currentPage, totalCount, totalPages } = useUsers();
  const limit = Number(searchParams.get("limit") || 10);
  const [optimisticUsers, optimisticDeleteUser] = useOptimistic(
    users,
    (curUsers, curUserId) => curUsers.filter((user) => user?._id !== curUserId),
  );

  function handleChangePage(page) {
    searchParams.set("page", page);
    setSearchParams(searchParams);
  }

  function handleOpenModal(user) {
    setSelectedUser(user);
    setOpenModal(true);
  }

  function closeModal() {
    setOpenModal(false);
    setSelectedUser(null);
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
          <h1 className="text-2xl font-serif font-bold">Users</h1>
          <p className="text-muted-foreground">
            Update satisfied user to Author
          </p>
        </div>
      </div>
      {/* Operations */}
      <UserOperation />

      {/* Writers Grid */}
      <UserList
        users={optimisticUsers}
        isLoading={isLoading}
        optimisticDeleteUser={optimisticDeleteUser}
        onEdit={handleOpenModal}
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handleChangePage}
        totalItems={totalCount}
        itemsPerPage={limit}
      />

      <Modal isOpen={openModal} onClose={closeModal} title="Update user">
        <UpdateForm closeModal={closeModal} user={selectedUser} />
      </Modal>
    </div>
  );
}
export default Users;
