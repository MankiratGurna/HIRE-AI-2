import { Bell, Search, UserCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Topbar() {
  const { user } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200 h-20 px-8 flex items-center justify-between shadow-sm">

      {/* Left */}

      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Welcome Back 👋
        </h1>

        <p className="text-gray-500 mt-1">
          {user?.fullname || "Student"}
        </p>
      </div>

      {/* Center */}

      <div className="hidden lg:flex items-center bg-gray-100 rounded-xl px-4 py-3 w-[420px]">

        <Search size={20} className="text-gray-500" />

        <input
          type="text"
          placeholder="Search jobs..."
          className="bg-transparent outline-none ml-3 w-full"
        />

      </div>

      {/* Right */}

      <div className="flex items-center gap-6">

        <button className="relative">

          <Bell
            size={26}
            className="text-gray-700 hover:text-blue-600"
          />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">

            2

          </span>

        </button>

        <div className="flex items-center gap-3">

          <UserCircle
            size={42}
            className="text-blue-600"
          />

          <div>

            <h3 className="font-semibold">

              {user?.fullname || "Student"}

            </h3>

            <p className="text-sm text-gray-500">

              {user?.role || "Student"}

            </p>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Topbar;