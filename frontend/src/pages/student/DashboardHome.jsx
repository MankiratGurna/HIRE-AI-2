import { useEffect, useState } from "react";
import {
  Briefcase,
  FileText,
  ClipboardList,
  TrendingUp,
} from "lucide-react";
import api from "../../services/api";

function DashboardHome() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await api.get("/dashboard/student");
      setDashboard(response.data.dashboard);
    } catch (error) {
      console.log(error);
      alert("Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh] text-2xl font-bold">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Welcome Banner */}

      <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white p-10 shadow-xl">

        <h1 className="text-4xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="mt-3 text-lg text-blue-100">
          Your AI career assistant is ready.
        </p>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-gray-500">
                Resume Score
              </p>

              <h2 className="text-5xl font-bold mt-4 text-blue-600">
                {dashboard.resume?.resumeScore || 0}
              </h2>

            </div>

            <FileText
              size={45}
              className="text-blue-500"
            />

          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-gray-500">
                Applications
              </p>

              <h2 className="text-5xl font-bold mt-4 text-green-600">
                {dashboard.applications?.total || 0}
              </h2>

            </div>

            <ClipboardList
              size={45}
              className="text-green-500"
            />

          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-gray-500">
                Jobs
              </p>

              <h2 className="text-5xl font-bold mt-4 text-purple-600">
                {dashboard.recommendedJobs?.length || 0}
              </h2>

            </div>

            <Briefcase
              size={45}
              className="text-purple-500"
            />

          </div>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between">

            <div>

              <p className="text-gray-500">
                Interviews
              </p>

              <h2 className="text-5xl font-bold mt-4 text-red-500">
                {dashboard.interviews?.total || 0}
              </h2>

            </div>

            <TrendingUp
              size={45}
              className="text-red-500"
            />

          </div>

        </div>

      </div>

      {/* Bottom Section */}

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Resume */}

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-6">
            Latest Resume
          </h2>

          {dashboard.resume ? (
            <>
              <p className="font-semibold">
                {dashboard.resume.filename}
              </p>

              <p className="text-gray-500 mt-3">
                Resume Score :
                {" "}
                {dashboard.resume.resumeScore}
              </p>
            </>
          ) : (
            <p className="text-gray-500">
              No Resume Uploaded
            </p>
          )}

        </div>

        {/* Applications */}

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-6">
            Application Summary
          </h2>

          <div className="space-y-3">

            <div className="flex justify-between">
              <span>Applied</span>
              <span className="font-bold">
                {dashboard.applications?.applied}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Reviewed</span>
              <span className="font-bold">
                {dashboard.applications?.reviewed}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Interview</span>
              <span className="font-bold">
                {dashboard.applications?.interview}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Selected</span>
              <span className="font-bold text-green-600">
                {dashboard.applications?.selected}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Rejected</span>
              <span className="font-bold text-red-600">
                {dashboard.applications?.rejected}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DashboardHome;