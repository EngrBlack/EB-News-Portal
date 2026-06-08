import { format, parseISO } from "date-fns";
import { useState } from "react";
import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";
import { HiOutlineEye, HiPencil, HiTrash } from "react-icons/hi2";
import { Link } from "react-router-dom";
import ConfirmDialog from "../../components/ConfirmDialog";
import Menus from "../../components/ui/Menus";
import { useDeleteArticle } from "./useDeleteArticle";

function ArticleItem({ article, optimisticDeleteArticle }) {
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { deleteArticle } = useDeleteArticle();

  function handleDelete() {
    optimisticDeleteArticle(article?._id);
    deleteArticle(article?._id);
  }

  return (
    <>
      <tr key={article?._id} className="table-row">
        <td className="table-cell">
          <div>
            <p className="font-medium">{article?.title}</p>
            <p className="text-sm text-muted-foreground md:hidden">
              {article?.categoryId}
            </p>
          </div>
        </td>
        <td className="table-cell hidden md:table-cell">
          <span className="badge-secondary">{article?.category?.name}</span>
        </td>
        <td className="table-cell hidden lg:table-cell text-muted-foreground">
          {article?.author?.name}
        </td>
        <td className="table-cell">
          <span
            className={`badge ${article?.status === "published" && "badge-success"} ${article?.status === "pending" && "badge-warning"} ${article?.status === "draft" && "badge-outline"}`}
          >
            {article?.status}
          </span>
        </td>
        <td className="table-cell hidden sm:table-cell text-muted-foreground">
          {format(parseISO(article?.createdAt), "MMM d, yyyy")}
        </td>
        <td className="table-cell text-right">
          <div className="flex items-center justify-end gap-1">
            <Menus>
              <Menus.Toggle id={article?._id} />
              <Menus.List id={article?._id}>
                <Menus.Button
                  type="link"
                  to={`/articles/${article?._id}`}
                  icon={<HiOutlineEye />}
                >
                  Details
                </Menus.Button>

                <Menus.Button
                  type="link"
                  to={`/articles/edit/${article?.id}`}
                  icon={<HiPencil />}
                >
                  Edit
                </Menus.Button>

                <Menus.Button
                  onClick={() => setDeleteTarget(article)}
                  icon={<HiTrash />}
                >
                  Delete
                </Menus.Button>
              </Menus.List>
            </Menus>

            {/* <Link
              to={`/articles/${article?._id}`}
              className="btn-ghost btn-icon"
              title="View"
            >
              <FiEye size={16} />
            </Link>
            <Link
              to={`/articles/edit/${article?.id}`}
              className="btn-ghost btn-icon"
              title="Edit"
            >
              <FiEdit2 size={16} />
            </Link>
            <button
              onClick={() => setDeleteTarget(article)}
              className="btn-ghost btn-icon text-destructive hover:bg-destructive/10"
              title="Delete"
            >
              <FiTrash2 size={16} />
            </button> */}
          </div>
        </td>
      </tr>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
      />
    </>
  );
}

export default ArticleItem;
