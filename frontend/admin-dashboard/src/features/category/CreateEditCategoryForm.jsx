import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { categorySchema } from "../../services/validators";
import { useState, useEffect } from "react";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import { useCreateCategory } from "./useCreateCategory";
import { useEditCategory } from "./useEditCategory";
import { ClipLoader } from "react-spinners";
import { toast } from "sonner";

function CreateEditCategoryForm({ closeModal, category }) {
  const isEditMode = Boolean(category);

  const { isCreating, createCategory } = useCreateCategory();
  const { isEditing, editCategory } = useEditCategory();
  const isLoading = isEditing || isCreating;

  const [preview, setPreview] = useState(category?.image || null);
  const [imageFile, setImageFile] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  // 🔥 Populate form when editing
  useEffect(() => {
    if (category) {
      setValue("name", category.name);
      setValue("description", category.description || "");
      setPreview(category.image || null);
    } else {
      reset();
      setPreview(null);
    }
  }, [category, setValue, reset]);

  // 🔥 HANDLE IMAGE CHANGE
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.warning("Please upload a valid image");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      toast.warning("Image must be less than 3MB");
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    return () => {
      if (preview && imageFile) URL.revokeObjectURL(preview);
    };
  }, [preview, imageFile]);

  const onSubmit = async (data) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("description", data.description || "");

    if (imageFile) {
      formData.append("image", imageFile);
    }

    if (isEditMode) {
      await editCategory({
        id: category._id,
        data: formData,
      });
    } else {
      await createCategory(formData);
    }

    closeModal();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Category Name"
        name="name"
        register={register}
        placeholder="Enter category name"
        error={errors?.name}
      />

      <Textarea
        label="Description"
        name="description"
        register={register}
        placeholder="Optional description"
        error={errors?.description}
      />

      <div>
        <label className="block mb-1">Category Image</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />
      </div>

      {preview && (
        <div>
          <p className="text-sm mb-1">Preview:</p>
          <img
            src={preview}
            alt="Preview"
            className="w-32 h-32 object-cover rounded"
          />
        </div>
      )}

      <div className="flex justify-end gap-2 pt-4">
        <button type="button" onClick={closeModal} className="btn-secondary">
          Cancel
        </button>

        <button type="submit" disabled={isLoading} className="btn-primary">
          {isLoading ? (
            <ClipLoader color="white" size={18} />
          ) : isEditMode ? (
            "Update"
          ) : (
            "Create"
          )}
        </button>
      </div>
    </form>
  );
}

export default CreateEditCategoryForm;
