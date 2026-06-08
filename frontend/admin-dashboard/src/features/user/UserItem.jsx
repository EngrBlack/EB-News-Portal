import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useState } from "react";
import { useDeleteUser } from "./useDeleteUser";
import { toast } from "sonner";
import { formatId } from "../../utils/helper";
import Menus from "../../components/ui/Menus";
import { HiOutlineEye, HiPencil, HiTrash } from "react-icons/hi2";

function UserItem({ user, optimisticDeleteUser, onEdit }) {
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { deleteUser } = useDeleteUser();

  function handleDelete() {
    if (deleteTarget) {
      if (deleteTarget.role === "admin") {
        toast.error("This user is an Admin, cannot be deleted.");
        setDeleteTarget(null);
        return;
      }
      optimisticDeleteUser(user?._id);
      deleteUser(user?._id);
      setDeleteTarget(null);
    }
  }

  return (
    <>
      <tr className="table-row">
        <td className="table-cell">{formatId(user?._id, 5)}</td>
        <td className="table-cell ">{user?.name}</td>
        <td className="table-cell ">{user?.category?.name}</td>
        <td className="table-cell ">{user?.role}</td>

        <td className="table-cell ">
          {user?.photo ? (
            <img
              src={user?.photo}
              alt={user?.name}
              className="rounded-full w-12 aspect-square"
            />
          ) : (
            <div className="rounded-full w-12 aspect-square flex items-center justify-center bg-muted">
              {user?.name?.split(" ").map((el) => el.at(0))}
            </div>
          )}
        </td>
        <td className="table-cell ">{user?.email}</td>

        <td className="table-cell">
          <span
            className={`badge ${
              user.status === "active" ? "badge-success" : "badge-warning"
            }`}
          >
            {user?.status}
          </span>
        </td>
        <td className="table-cell">
          <div className="flex items-center  gap-1">
            <Menus>
              <Menus.Toggle id={user?._id} />
              <Menus.List id={user?._id}>
                <Menus.Button icon={<HiOutlineEye />}>Details</Menus.Button>
                <Menus.Button onClick={onEdit} icon={<HiPencil />}>
                  Edit
                </Menus.Button>
                <Menus.Button
                  onClick={() => setDeleteTarget(user)}
                  icon={<HiTrash />}
                >
                  Delete
                </Menus.Button>
              </Menus.List>
            </Menus>
          </div>
        </td>
      </tr>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title={`${user?.role === "author" ? "Delete Author" : "Delete User"}`}
        message={
          deleteTarget?.role === "admin"
            ? `Cannot delete "${deleteTarget?.name}" because he/she is an ${deleteTarget?.role}.`
            : `Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`
        }
      />
    </>
  );
}

export default UserItem;
