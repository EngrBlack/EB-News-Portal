import { format, parseISO } from "date-fns";
import {
  FiCalendar,
  FiEdit2,
  FiFileText,
  FiMail,
  FiTrash2,
} from "react-icons/fi";
import {
  HiOutlineEye,
  HiOutlinePower,
  HiPencil,
  HiPower,
  HiTrash,
} from "react-icons/hi2";
import { formatName } from "../../utils/helper";
import { useState } from "react";
import Menus from "../../components/ui/Menus";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useDeleteUser } from "./../user/useDeleteUser";
import { toast } from "sonner";
import { useDeactivateAuthor } from "./useDeactivateAuthor";
import { useRestoreAuthor } from "./useRestoreAuthor";

function AuthorItem({ author, optimisticDeleteAuthor, onShowDetails }) {
  const [deleteTarget, setDeleteTarget] = useState();
  const { deleteUser } = useDeleteUser();
  const { deactivateAuthor } = useDeactivateAuthor();
  const { restoreAuthor } = useRestoreAuthor();

  async function handleDelete() {
    if (deleteTarget) {
      if (deleteTarget.role === "admin") {
        toast.error("This user is an Admin, cannot be deleted.");
        setDeleteTarget(null);
        return;
      }
      optimisticDeleteAuthor(author?._id);
      deleteUser(author?._id);
      setDeleteTarget(null);
    }
  }

  async function handleDeactivate() {
    await deactivateAuthor(author?._id);
  }
  async function handleRestore() {
    await restoreAuthor(author?._id);
  }

  return (
    <div className="card p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-4 items-center justify-center">
          <div className="w-14 h-14 overflow-hidden rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl font-semibold">
            {author?.photo ? (
              <img
                src={author?.photo}
                alt={author?.name}
                className="w-full h-full object-cover"
              />
            ) : (
              formatName(author?.name)
            )}
          </div>
          <div>
            <h3 className="font-semibold  mb-1">{author?.name}</h3>
            <p className="text-sm text-muted-foreground text-capitalize">
              {formatName(author?.role)}
            </p>
          </div>
        </div>

        <Menus>
          <Menus.Toggle id={author?._id} />
          <Menus.List id={author?._id}>
            <Menus.Button onClick={onShowDetails} icon={<HiOutlineEye />}>
              Details
            </Menus.Button>
            {author?.status === "active" ? (
              <Menus.Button
                onClick={handleDeactivate}
                icon={<HiOutlinePower />}
              >
                Deactivate
              </Menus.Button>
            ) : (
              <Menus.Button onClick={handleRestore} icon={<HiOutlinePower />}>
                Activate
              </Menus.Button>
            )}
            <Menus.Button
              onClick={() => setDeleteTarget(author)}
              icon={<HiTrash />}
            >
              Delete
            </Menus.Button>
          </Menus.List>
        </Menus>
      </div>

      <p className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
        <FiMail size={14} />
        {author?.email}
      </p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 py-4 border-t border-border">
        <div className="flex items-center gap-2">
          <FiFileText />
          <div>
            <p className="text-lg font-semibold text-foreground">
              {author?.totalArticles}
            </p>
            <p className="text-xs text-muted-foreground">Articles</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <HiOutlineEye />
          <div>
            <p className="text-lg font-semibold text-foreground">
              {/* {(author?.totalViews / 1000).toFixed(1)}K */}
              20k
            </p>
            <p className="text-xs text-muted-foreground">Views</p>
          </div>
        </div>
      </div>
      {/*  */}

      <div className="flex items-center justify-between text-sm pt-4 border-t border-border">
        <span
          className={`badge ${
            author?.status === "active" ? "badge-success" : "badge-warning"
          }`}
        >
          {author?.status === "active" ? "Active" : "In-acvite"}
        </span>

        <span className="flex items-center gap-1 text-muted-foreground">
          <FiCalendar size={14} />
          {format(parseISO(author?.createdAt), "MMM yyyy")}
        </span>
      </div>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Author"
        message={
          deleteTarget?.role === "admin" || deleteTarget?.totalArticles > 0
            ? `Cannot delete "${deleteTarget?.name}" because it has ${deleteTarget?.totalArticles} articles}.`
            : `Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`
        }
      />
    </div>
  );
}

export default AuthorItem;
