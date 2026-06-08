import { Navigate, Outlet } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { useUser } from "../features/authentication/useUser";
import Header from "./Header";
import Sidebar from "./Sidebar";

function DashboardLayout() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <ClipLoader color="hsl(221, 83%, 53%)" size={40} />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-4 lg:p-6 lg:mt-16 lg:ml-64 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
