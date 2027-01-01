import { useState } from "react";
import { Bell, Building2, LogOut, UserCircle } from "lucide-react";
import { logout } from "../../api/auth.api";
import { useAuth } from "../../context/auth.context";
import { formatHome } from "../../utils/resident.util";

export default function Header() {
  const { user, setUser } = useAuth();
  const [hasFailed, setHasFailed] = useState(false);
  const isAdmin = user?.role === "admin";

  async function handleLogout() {
    setHasFailed(false);
    try {
      await logout();
      setUser(null);
    } catch (error) {
      // The session is still active, so do not show the login page.
      console.error(error);
      setHasFailed(true);
    }
  }

  return (
    <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 text-white p-2 rounded-lg">
          <Building2 size={23} />
        </div>

        <div>
          <h1 className="font-bold text-gray-900 text-lg">
            Sunrise Heights
          </h1>
          <p className="text-xs text-gray-500">
            {isAdmin ? "Admin Portal" : "Resident Portal"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="text-gray-500 hover:text-blue-600">
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={32} className="text-gray-500" />
          <div>
            <p className="text-sm font-semibold text-gray-800">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500">
              {user && !isAdmin ? formatHome(user.block, user.flat) : "Admin"}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
        >
          <LogOut size={18} />
          Log out
        </button>
        {hasFailed && (
          <p role="alert" className="text-xs text-red-600">
            Log out failed. Please try again.
          </p>
        )}
      </div>
    </header>
  );
}