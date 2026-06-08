import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiMail, FiMapPin, FiPhone, FiSave, FiUser } from "react-icons/fi";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import { profileSchema } from "../../services/validators";
import { useUser } from "../authentication/useUser";
import { useCategories } from "./../category/useCategories";
import { useUpdateProfile } from "./useUpdateProfile";
function UpdateUserProfile() {
  const { isUpdating, updateProfile } = useUpdateProfile();
  const { user } = useUser();
  const { categories } = useCategories();
  console.log(user);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      contact: user?.contact || "",
      address: user?.address || "",
      bio: user?.bio || "",
      category: user?.category?._id || "",
    },
  });

  const onSubmit = async (data) => {
    console.log("not...", data);
    // console.log(...data);
    const payload = {
      ...data,
      contact: data.contact
        ? Number(data.contact.replace(/\D/g, ""))
        : undefined,
    };

    await updateProfile(payload);
    reset(payload);
  };

  return (
    <div className="card p-6">
      <h3 className="font-semibold text-lg mb-4">Personal Information</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            icon={<FiUser className=" text-muted-foreground" size={18} />}
            label="Full Name"
            name="name"
            placeholder="Your full name"
            register={register}
            error={errors.name}
          />
          <Input
            icon={<FiMail className="text-muted-foreground" size={18} />}
            label="Email Address"
            name="email"
            type="email"
            placeholder="your@email.com"
            register={register}
            error={errors.email}
            disabled={true}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            icon={<FiPhone className="text-muted-foreground" size={18} />}
            label="Contact Number"
            name="contact"
            placeholder="+234 800-0000-100"
            register={register}
            error={errors.contact}
          />
          <div>
            <label className="label mb-2 block">Category</label>

            <select className="select-field w-full" {...register("category")}>
              <option value="">Select category</option>

              {categories?.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>

            {errors.categoryId && (
              <p className="text-sm text-destructive mt-1">
                {errors.category.message}
              </p>
            )}
          </div>
        </div>

        <Textarea
          label="Bio-Data"
          className="h-28"
          name="bio"
          placeholder="Enter your bio-data here."
          register={register}
          error={errors.bio}
        />

        <Textarea
          icon={<FiMapPin className="text-muted-foreground" size={18} />}
          label="Addres"
          className="h-34"
          name="address"
          placeholder="Your address"
          register={register}
          error={errors.address}
        />

        <div className="flex justify-end">
          <button type="submit" disabled={isUpdating} className="btn-primary ">
            <FiSave size={16} />
            <span>{isUpdating ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpdateUserProfile;
