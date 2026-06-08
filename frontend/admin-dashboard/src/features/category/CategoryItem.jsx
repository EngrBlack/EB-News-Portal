import { useState } from "react";
import { FiEdit2, FiFileText, FiFolder, FiTrash2 } from "react-icons/fi";
import { toast } from "sonner";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useDeleteCategory } from "./useDeleteCategory";
import Menus from "../../components/ui/Menus";
import { HiOutlineEye, HiPencil, HiTrash } from "react-icons/hi2";

function CategoryItem({ category, optimisticDeleteCategory, onEdit }) {
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { deleteCategory } = useDeleteCategory();

  const handleDelete = async () => {
    if (deleteTarget) {
      if (deleteTarget.articleCount > 0) {
        toast.error("Cannot delete category with articles");
        setDeleteTarget(null);
        return;
      }
      optimisticDeleteCategory(deleteTarget._id);
      deleteCategory(deleteTarget._id);

      setDeleteTarget(null);
    }
  };

  return (
    <>
      <li className="card p-6 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <FiFolder className="text-primary" size={24} />
          </div>
          <Menus>
            <Menus.Toggle id={category?._id} />
            <Menus.List id={category?._id}>
              <Menus.Button onClick={onEdit} icon={<HiPencil />}>
                Edit
              </Menus.Button>
              <Menus.Button
                onClick={() => setDeleteTarget(category)}
                icon={<HiTrash />}
              >
                Delete
              </Menus.Button>
            </Menus.List>
          </Menus>
        </div>
        <h3 className="font-semibold text-lg mb-1">{category?.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {category?.description || "No description"}
        </p>
        <div className="flex items-center justify-between text-sm  pt-4 border-t border-border">
          <span className="badge-secondary flex gap-1 items-center rounded py-0.5 px-1.5">
            <FiFileText size={14} />
            <span>{category?.articleCount} articles</span>
          </span>
          <span className="text-muted-foreground">/{category.slug}</span>
        </div>
      </li>
      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Category"
        message={
          deleteTarget?.articleCount > 0
            ? `Cannot delete "${deleteTarget?.name}" because it has ${deleteTarget?.articleCount} articles.`
            : `Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`
        }
      />
    </>
  );
}

export default CategoryItem;
