import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HiOutlineEye } from "react-icons/hi2";
import { z } from "zod";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import { format, parseISO } from "date-fns";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiMail,
  FiFileText,
  FiCalendar,
} from "react-icons/fi";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import Pagination from "../components/Pagination";
import { toast } from "sonner";
import { ClipLoader } from "react-spinners";
import { useUser } from "../features/authentication/useUser";

const ITEMS_PER_PAGE = 9;

const writerSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().email("Please enter a valid email"),
  bio: z.string().max(300, "Bio is too long").optional(),
});

function Writers() {
  const { writers, addWriter, updateWriter, deleteWriter } = useData();
  // const { user, isAdmin } = useAuth();
  const { user, isAdmin } = useUser();
  console.log(user);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWriter, setEditingWriter] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Only admins can access this page
  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(writerSchema),
    defaultValues: {
      name: "",
      email: "",
      bio: "",
    },
  });

  // Pagination
  const totalPages = Math.ceil(writers.length / ITEMS_PER_PAGE);
  const paginatedWriters = writers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const openModal = (writer = null) => {
    if (writer) {
      setEditingWriter(writer);
      setValue("name", writer.name);
      setValue("email", writer.email);
      setValue("bio", writer.bio || "");
    } else {
      setEditingWriter(null);
      reset();
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingWriter(null);
    reset();
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      if (editingWriter) {
        updateWriter(editingWriter.id, data, user);
        toast.success("Writer updated successfully");
      } else {
        addWriter(data, user);
        toast.success("Writer added successfully");
      }
      closeModal();
    } catch (err) {
      toast.error(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = () => {
    if (deleteTarget) {
      if (deleteTarget.articleCount > 0) {
        toast.error("Cannot delete writer with articles");
        setDeleteTarget(null);
        return;
      }
      deleteWriter(deleteTarget.id, user);
      toast.success("Writer deleted successfully");
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold">Writers</h1>
          <p className="text-muted-foreground">Manage your team of writers</p>
        </div>
        <button onClick={() => openModal()} className="btn-primary">
          <FiPlus size={18} />
          Add Writer
        </button>
      </div>

      {/* Writers Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {paginatedWriters.map((writer) => (
          <div
            key={writer.id}
            className="card p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex gap-4 items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl font-semibold">
                  {writer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{writer.name}</h3>
                  <p className="text-sm text-muted-foreground">Author</p>
                </div>
              </div>
              <div className="flex gap-0.5">
                <button
                  onClick={() => openModal(writer)}
                  className="btn-ghost btn-icon"
                  title="Edit"
                >
                  <FiEdit2 size={14} />
                </button>
                <button
                  onClick={() => setDeleteTarget(writer)}
                  className="btn-ghost btn-icon text-destructive hover:bg-destructive/10"
                  title="Delete"
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            </div>

            {/* <h3 className="font-semibold text-lg mb-1">{writer.name}</h3> */}
            <p className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
              <FiMail size={14} />
              {writer.email}
            </p>
            {/* <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {writer.bio || "No bio available"}
            </p> */}

            {/*  */}
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 py-4 border-t border-border">
              <div className="flex items-center gap-2">
                {/* <FileText className="h-4 w-4 text-muted-foreground" /> */}
                <FiFileText />
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    {/* {writer.articleCount} */}201
                  </p>
                  <p className="text-xs text-muted-foreground">Articles</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* <Eye className="h-4 w-4 text-muted-foreground" /> */}
                <HiOutlineEye />
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    {/* {(writer.totalViews / 1000).toFixed(1)}K */}
                    20k
                  </p>
                  <p className="text-xs text-muted-foreground">Views</p>
                </div>
              </div>
            </div>
            {/*  */}

            <div className="flex items-center justify-between text-sm pt-4 border-t border-border">
              <span className="flex items-center gap-1 rounded-full bg-green-400 py-[1px] px-2.5">
                {/* <FiFileText size={14} />
                {writer.articleCount} articles */}
                active
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <FiCalendar size={14} />
                {format(parseISO(writer.joinedAt), "MMM yyyy")}
              </span>
            </div>
          </div>
        ))}
        {writers.length === 0 && (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            No writers yet. Add your first writer!
          </div>
        )}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={writers.length}
        itemsPerPage={ITEMS_PER_PAGE}
      />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingWriter ? "Edit Writer" : "Add Writer"}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label mb-2 block">Name</label>
            <input
              type="text"
              className="input-field"
              placeholder="Writer name"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-sm text-destructive mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="label mb-2 block">Email</label>
            <input
              type="email"
              className="input-field"
              placeholder="writer@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-destructive mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="label mb-2 block">Bio</label>
            <textarea
              className="textarea-field"
              placeholder="Brief bio about the writer"
              rows={3}
              {...register("bio")}
            />
            {errors.bio && (
              <p className="text-sm text-destructive mt-1">
                {errors.bio.message}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="btn-primary">
              {isLoading ? (
                <ClipLoader color="white" size={18} />
              ) : editingWriter ? (
                "Update"
              ) : (
                "Add"
              )}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Writer"
        message={
          deleteTarget?.articleCount > 0
            ? `Cannot delete "${deleteTarget?.name}" because they have ${deleteTarget?.articleCount} articles.`
            : `Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`
        }
      />
    </div>
  );
}
export default Writers;
