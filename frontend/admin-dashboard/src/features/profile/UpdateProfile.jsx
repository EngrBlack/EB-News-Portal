import UpdateUserPassword from "./UpdateUserPassword";
import UpdateUserProfile from "./UpdateUserProfile";

function UpdateProfile() {
  return (
    <div className="lg:col-span-2 space-y-6">
      <UpdateUserProfile />
      <UpdateUserPassword />
    </div>
  );
}

export default UpdateProfile;
