import { useUser } from "../features/authentication/useUser";
import UpdateAvatar from "../features/profile/UpdateAvatar";
import UpdateProfile from "../features/profile/UpdateProfile";

function Profile() {
  const { user } = useUser();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-serif font-bold">Profile Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <UpdateAvatar />
        <UpdateProfile />
      </div>
    </div>
  );
}

export default Profile;
