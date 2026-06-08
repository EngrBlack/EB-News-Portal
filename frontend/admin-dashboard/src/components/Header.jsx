import { FiBell, FiMoon, FiPlus, FiSun } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

import { useUser } from "../features/authentication/useUser";
import { formatName } from "../utils/helper";

function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useUser();

  return (
    <header className="z-30 lg:fixed lg:top-0 lg:right-0 lg:w-[calc(100%-16rem)] h-16 bg-header border-b border-header-border px-4 lg:px-6 flex items-center justify-between">
      <div className="lg:hidden w-10" /> {/* Spacer for mobile menu button */}
      <div className="flex-1 flex items-center justify-end gap-2">
        {/* New Article Button */}
        <Link to="/articles/new" className="btn-primary">
          <FiPlus size={18} />
          <span className="hidden sm:inline">New Article</span>
        </Link>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="btn-ghost btn-icon"
          title={
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
        >
          {theme === "light" ? <FiMoon size={20} /> : <FiSun size={20} />}
        </button>

        {/* Notifications */}
        <button className="btn-ghost btn-icon relative">
          <FiBell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
        </button>

        {/* User Avatar (Desktop) */}
        <Link
          to="/profile"
          className="hidden lg:flex items-center gap-2 ml-2 pl-4 border-l border-border hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm overflow-hidden">
            {user?.photo ? (
              <img
                src={user?.photo}
                alt={formatName(user?.name)}
                className="w-full h-full object-cover"
              />
            ) : (
              formatName(user?.name)
            )}
          </div>
          <span className="text-sm font-medium">{formatName(user?.name)}</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
