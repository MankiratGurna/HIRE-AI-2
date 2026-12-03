import {
  Bell,
  Search,
  UserCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function RecruiterTopbar() {
  const { user } = useAuth();

  return (
    <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between shadow-sm">

      {/* Left */}

      <div>

        <h1 className="text-3xl font-bold text-slate-800">
          Recruiter Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Welcome back, {user?.fullname || "Recruiter"} 👋
        </p>

      </div>

      {/* Search */}

      <div className="hidden lg:flex items-center bg-gray-100 rounded-xl px-5 py-3 w-[420px]">

        <Search
          size={20}
          className="text-gray-500"
        />

        <input
          type="text"
          placeholder="Search candidates, jobs..."
          className="bg-transparent outline-none ml-3 w-full"
        />

      </div>

      {/* Right */}

      <div className="flex items-center gap-6">

        <button className="relative">

          <Bell
            size={25}
            className="text-gray-700 hover:text-blue-600 transition"
          />

          <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">

            5

          </span>

        </button>

        <div className="flex items-center gap-3">

          <UserCircle
            size={42}
            className="text-blue-600"
          />

          <div>

            <h2 className="font-semibold">
              {user?.fullname || "Recruiter"}
            </h2>

            <p className="text-sm text-gray-500">
              {user?.email}
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}

export default RecruiterTopbar;