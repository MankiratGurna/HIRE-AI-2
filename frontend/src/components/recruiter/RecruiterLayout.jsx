import { Outlet } from "react-router-dom";
import RecruiterSidebar from "./RecruiterSidebar";
import RecruiterTopbar from "./RecruiterTopbar";

function RecruiterLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}

      <RecruiterSidebar />

      {/* Main Content */}

      <div className="flex-1 flex flex-col">

        {/* Topbar */}

        <RecruiterTopbar />

        {/* Page Content */}

        <main className="flex-1 p-8 overflow-y-auto">

          <Outlet />

        </main>

      </div>

    </div>
  );
}

export default RecruiterLayout;