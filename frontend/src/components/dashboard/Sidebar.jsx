import {
  LayoutDashboard,
  FileText,
  Briefcase,
  ClipboardList,
  Bot,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuClass = ({ isActive }) =>
    `flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 font-semibold ${
      isActive
        ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
        : "text-gray-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <aside className="w-72 min-h-screen bg-slate-900 text-white flex flex-col">

      {/* Logo */}

      <div className="p-8 border-b border-slate-700">

        <h1 className="text-4xl font-extrabold text-blue-400">
          HireAI
        </h1>

        <p className="text-gray-400 mt-2">
          AI Career Platform
        </p>

      </div>

      {/* User */}

      <div className="px-8 py-6 border-b border-slate-700">

        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-2xl font-bold">

          {user?.fullname?.charAt(0).toUpperCase() || "S"}

        </div>

        <h2 className="mt-4 text-xl font-bold">

          {user?.fullname || "Student"}

        </h2>

        <p className="text-gray-400">

          {user?.email}

        </p>

      </div>

      {/* Menu */}

      <nav className="flex-1 p-5 space-y-3">

        <NavLink
          to="/dashboard/student"
          end
          className={menuClass}
        >
          <LayoutDashboard size={22} />
          Dashboard
        </NavLink>

        <NavLink
          to="/dashboard/student/resume"
          className={menuClass}
        >
          <FileText size={22} />
          Resume
        </NavLink>

        <NavLink
          to="/dashboard/student/jobs"
          className={menuClass}
        >
          <Briefcase size={22} />
          Jobs
        </NavLink>

        <NavLink
          to="/dashboard/student/applications"
          className={menuClass}
        >
          <ClipboardList size={22} />
          Applications
        </NavLink>

        <NavLink
          to="/dashboard/student/interview"
          className={menuClass}
        >
          <Bot size={22} />
          AI Interview
        </NavLink>

      </nav>

      {/* Bottom */}

      <div className="p-5 border-t border-slate-700">

        <button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 rounded-xl py-4 font-semibold flex items-center justify-center gap-3 transition"
        >
          <LogOut size={20} />
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;