import {
  LayoutDashboard,
  Briefcase,
  FolderOpen,
  Users,
  Brain,
  User,
  LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function RecruiterSidebar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const menuClass = ({ isActive }) =>
    `flex items-center gap-4 px-5 py-4 rounded-2xl font-semibold transition ${
      isActive
        ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
        : "text-gray-300 hover:bg-slate-800 hover:text-white"
    }`;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-72 min-h-screen bg-slate-900 text-white flex flex-col">

      <div className="p-8 border-b border-slate-700">

        <h1 className="text-4xl font-bold text-blue-400">
          HireAI
        </h1>

        <p className="text-gray-400 mt-2">
          Recruiter Portal
        </p>

      </div>

      <div className="px-8 py-6 border-b border-slate-700">

        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-2xl font-bold">

          {user?.fullname?.charAt(0).toUpperCase() || "R"}

        </div>

        <h2 className="mt-4 text-xl font-bold">
          {user?.fullname}
        </h2>

        <p className="text-gray-400">
          Recruiter
        </p>

      </div>

      <nav className="flex-1 p-5 space-y-3">

        <NavLink
          end
          to="/dashboard/recruiter"
          className={menuClass}
        >
          <LayoutDashboard size={22} />
          Dashboard
        </NavLink>

        <NavLink
          to="/dashboard/recruiter/post-job"
          className={menuClass}
        >
          <Briefcase size={22} />
          Post Job
        </NavLink>

        <NavLink
          to="/dashboard/recruiter/jobs"
          className={menuClass}
        >
          <FolderOpen size={22} />
          Manage Jobs
        </NavLink>

        <NavLink
          to="/dashboard/recruiter/applications"
          className={menuClass}
        >
          <Users size={22} />
          Applications
        </NavLink>

        <NavLink
          to="/dashboard/recruiter/interviews"
          className={menuClass}
        >
          <Brain size={22} />
          Interview Results
        </NavLink>

        <NavLink
          to="/dashboard/recruiter/profile"
          className={menuClass}
        >
          <User size={22} />
          Profile
        </NavLink>

      </nav>

      <div className="p-5 border-t border-slate-700">

        <button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 rounded-xl py-4 flex justify-center items-center gap-3 font-semibold"
        >
          <LogOut size={20} />
          Logout
        </button>

      </div>

    </aside>
  );
}

export default RecruiterSidebar;