import { useState } from "react";
import {
  FiFileText,
  FiLogOut,
  FiMenu,
  FiSettings,
  FiUsers,
  FiX,
} from "react-icons/fi";
import {
  HiHomeModern,
  HiOutlineFolderOpen,
  HiOutlineUserGroup,
  HiOutlineUsers,
} from "react-icons/hi2";
import { NavLink, useLocation } from "react-router-dom";
import { useLogout } from "../features/authentication/useLogout";
import { useUser } from "../features/authentication/useUser";
import { formatName } from "../utils/helper";

function Sidebar() {
  const { user, isAdmin } = useUser();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const { logout } = useLogout();

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: HiHomeModern },
    { path: "/articles", label: "Articles", icon: FiFileText },
    { path: "/categories", label: "Categories", icon: HiOutlineFolderOpen },
  ];

  if (isAdmin) {
    navItems.push({ path: "/authors", label: "Authors", icon: HiOutlineUsers });
    navItems.push({ path: "/users", label: "Users", icon: HiOutlineUserGroup });
    // navItems.push({ path: "/writers", label: "Writers", icon: FiUsers });
  }
  navItems.push({ path: "/profile", label: "Profile", icon: FiSettings });

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 btn-ghost p-2"
      >
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed  inset-y-0 left-0 z-40 
        w-64 bg-sidebar border-r border-sidebar-border
        transform transition-transform duration-200 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        flex flex-col
      `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="text-xl font-serif font-bold text-primary">
            EngrB NewsPortal
          </h1>
          <p className="text-xs text-muted-foreground mt-1">Dashboard</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={
                isActive(item.path) ? "sidebar-link-active" : "sidebar-link"
              }
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User info */}
        <div className="p-4 border-t border-sidebar-border">
          <NavLink
            to="/profile"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 mb-3 p-2 -m-2 rounded-lg hover:bg-sidebar-accent transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold overflow-hidden">
              {user?.photo ? (
                <img
                  src={user?.photo}
                  alt={user?.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                formatName(user?.name)
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {formatName(user?.name)}
              </p>
              <p className="text-xs text-muted-foreground capitalize">
                {formatName(user?.role)}
              </p>
            </div>
          </NavLink>
          <button
            onClick={logout}
            className="sidebar-link w-full text-destructive hover:bg-destructive/10"
          >
            <FiLogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
