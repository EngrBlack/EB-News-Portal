import { useRef, useState } from "react";
import { FiCamera } from "react-icons/fi";
import { useUser } from "../../features/authentication/useUser";
import { useUpdateProfile } from "./useUpdateProfile";
import { toast } from "sonner";
import { formatName } from "../../utils/helper";

function UpdateAvatar() {
  const fileInputRef = useRef(null);
  const { user } = useUser();
  const { isUpdating, updateProfile } = useUpdateProfile();

  const [preview, setPreview] = useState(user?.photo || null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      toast.error("Image must be less than 3MB");
      return;
    }

    //  Preview instantly
    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);

    // Prepare upload
    const formData = new FormData();
    formData.append("photo", file);

    // Send to backend
    await updateProfile(formData);
  };

  return (
    <div className="lg:col-span-1">
      <div className="card p-6 text-center">
        <div className="relative inline-block">
          {/* Avatar */}
          <div
            className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center mx-auto overflow-hidden cursor-pointer group"
            onClick={handleAvatarClick}
          >
            {preview ? (
              <img
                src={preview}
                alt={user?.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-4xl font-bold text-primary">
                {user?.name?.charAt(0) || "U"}
              </span>
            )}

            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
              <FiCamera className="text-white" size={24} />
            </div>
          </div>

          {/* Hidden input */}
          <input
            ref={fileInputRef}
            name="photo"
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
        </div>

        <h2 className="mt-4 font-semibold text-lg">{formatName(user?.name)}</h2>
        <p className="text-muted-foreground text-sm capitalize">
          {formatName(user?.role)}
        </p>

        <button
          onClick={handleAvatarClick}
          disabled={isUpdating}
          className="btn-secondary mt-4 w-full"
        >
          <FiCamera size={16} />
          <span>{isUpdating ? "Uploading..." : "Change Photo"}</span>
        </button>
      </div>
    </div>
  );
}

export default UpdateAvatar;
