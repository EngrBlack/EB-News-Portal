import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FiArrowLeft, FiSave, FiUpload, FiX } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { toast } from "sonner";
import { useCreateArticle } from "../features/article/useCreateArticle";
import { useEditArticle } from "../features/article/useEditArticle";
import { useCategories } from "../features/category/useCategories";
import { articleSchema } from "../services/validators";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import useArticle from "../features/article/useArticle";

function ArticleForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { categories } = useCategories();

  const { article: existingArticle } = useArticle(id);

  const isEditingMode = !!id;

  const { isCreating, createArticle } = useCreateArticle();
  const { isEditing, editArticle } = useEditArticle();

  const isLoading = isCreating || isEditing;

  const [imagePreview, setImagePreview] = useState(null);
  const [featuredImage, setFeaturedImage] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: "",
      excerpt: "",
      description: "",
      categoryId: "",
      status: "draft",
    },
  });

  // Load article when editing
  useEffect(() => {
    if (existingArticle) {
      setValue("title", existingArticle.title);
      setValue("excerpt", existingArticle.excerpt);
      setValue("description", existingArticle.description);
      setValue("categoryId", existingArticle.category?._id);
      setValue("status", existingArticle.status);

      if (existingArticle.imageUrl) {
        setImagePreview(existingArticle.imageUrl);
      }
    }
  }, [existingArticle, setValue]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.warning("Please upload a valid image");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      toast.warning("Image must be less than 3MB");
      return;
    }

    setFeaturedImage(file);

    const reader = new FileReader();

    reader.onloadend = () => {
      setImagePreview(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setFeaturedImage(null);
    setImagePreview(null);
  };

  const onSubmit = async (data) => {
    console.log(data);

    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("excerpt", data.excerpt);
    formData.append("description", data.description);
    formData.append("category", data.categoryId);
    formData.append("status", data.status);

    if (featuredImage) {
      formData.append("imageUrl", featuredImage);
    }

    if (isEditingMode) {
      await editArticle({
        id: existingArticle._id,
        data: formData,
      });
    } else {
      await createArticle(formData);
    }

    navigate("/articles");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/articles")}
          className="btn-ghost btn-icon"
        >
          <FiArrowLeft size={20} />
        </button>

        <div>
          <h1 className="text-2xl font-serif font-bold">
            {isEditingMode ? "Edit Article" : "New Article"}
          </h1>

          <p className="text-muted-foreground">
            {isEditingMode ? "Update your article" : "Create a new article"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6 space-y-4">
              <Input
                name="title"
                label="Title"
                placeholder="Enter article title"
                register={register}
                error={errors.title}
              />

              <Textarea
                name="excerpt"
                label="Excerpt"
                placeholder="A brief summary..."
                register={register}
                error={errors.excerpt}
                rows={3}
              />

              <Textarea
                name="description"
                label="Description"
                placeholder="Write article content..."
                register={register}
                error={errors.description}
                rows={10}
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Featured Image */}
            <div className="card p-6">
              <label className="label mb-3 block">Featured Image</label>

              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-40 object-cover rounded-lg"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 btn-destructive btn-icon h-8 w-8"
                  >
                    <FiX size={16} />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors">
                  <FiUpload className="text-muted-foreground mb-2" size={24} />

                  <span className="text-sm text-muted-foreground">
                    Click to upload
                  </span>

                  <span className="text-xs text-muted-foreground mt-1">
                    Max 3MB
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Category & Status */}
            <div className="card p-6 space-y-4">
              <div>
                <label className="label mb-2 block">Category</label>

                <select
                  className="select-field w-full"
                  {...register("categoryId")}
                >
                  <option value="">Select category</option>

                  {categories?.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                {errors.categoryId && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.categoryId.message}
                  </p>
                )}
              </div>

              <div>
                <label className="label mb-2 block">Status</label>

                <select className="select-field w-full" {...register("status")}>
                  <option value="draft">Draft</option>
                  <option value="pending">To be Published</option>
                </select>
                {errors?.status && (
                  <p className="text-sm text-destructive mt-1">
                    {errors?.status?.message}
                  </p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigate("/articles")}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex-1"
              >
                {isLoading ? (
                  <span className="flex gap-1 items-center justify-center">
                    <ClipLoader color="white" size={18} />

                    {isEditingMode ? "Updating..." : "Submitting..."}
                  </span>
                ) : (
                  <>
                    <FiSave size={18} />

                    {isEditingMode ? "Update" : "Submit"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ArticleForm;
