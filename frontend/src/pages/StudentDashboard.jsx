import { useEffect, useState } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import api from "../services/api";

function StudentDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/dashboard/student");
      setDashboard(response.data.dashboard);
    } catch (error) {
      console.log(error);
      alert("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-[80vh]">
          <h1 className="text-3xl font-bold">
            Loading Dashboard...
          </h1>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      {/* Statistics */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <p className="text-gray-500">
            Resume Score
          </p>

          <h1 className="text-5xl font-bold text-blue-600 mt-4">
            {dashboard.resume?.resumeScore || 0}
          </h1>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <p className="text-gray-500">
            Applications
          </p>

          <h1 className="text-5xl font-bold text-green-600 mt-4">
            {dashboard.applications?.total || 0}
          </h1>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <p className="text-gray-500">
            Recommended Jobs
          </p>

          <h1 className="text-5xl font-bold text-purple-600 mt-4">
            {dashboard.recommendedJobs?.length || 0}
          </h1>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <p className="text-gray-500">
            Interviews
          </p>

          <h1 className="text-5xl font-bold text-red-500 mt-4">
            {dashboard.interviews?.total || 0}
          </h1>

        </div>

      </div>

      {/* Resume */}

      <div className="bg-white rounded-2xl shadow-lg mt-8 p-8">

        <h2 className="text-2xl font-bold mb-5">
          Resume
        </h2>

        {dashboard.resume ? (
          <>
            <p>
              <strong>Filename :</strong>{" "}
              {dashboard.resume.filename}
            </p>

            <p className="mt-3">
              <strong>Resume Score :</strong>{" "}
              {dashboard.resume.resumeScore}
            </p>
          </>
        ) : (
          <p className="text-gray-500">
            No Resume Uploaded
          </p>
        )}

      </div>

      {/* Recommended Jobs */}

      <div className="bg-white rounded-2xl shadow-lg mt-8 p-8">

        <h2 className="text-2xl font-bold mb-5">
          Recommended Jobs
        </h2>

        {dashboard.recommendedJobs?.length > 0 ? (
          dashboard.recommendedJobs.map((job, index) => (
            <div
              key={index}
              className="border rounded-xl p-5 mb-4"
            >
              <h3 className="font-bold text-xl">
                {job.title}
              </h3>

              <p>{job.company}</p>

              <p>{job.location}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">
            No recommended jobs.
          </p>
        )}

      </div>

      {/* Applications */}

      <div className="bg-white rounded-2xl shadow-lg mt-8 p-8">

        <h2 className="text-2xl font-bold mb-5">
          Application Status
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">

          <div>
            <p className="text-gray-500">Applied</p>
            <h2 className="text-3xl font-bold">
              {dashboard.applications?.applied}
            </h2>
          </div>

          <div>
            <p className="text-gray-500">Reviewed</p>
            <h2 className="text-3xl font-bold">
              {dashboard.applications?.reviewed}
            </h2>
          </div>

          <div>
            <p className="text-gray-500">Interview</p>
            <h2 className="text-3xl font-bold">
              {dashboard.applications?.interview}
            </h2>
          </div>

          <div>
            <p className="text-gray-500">Selected</p>
            <h2 className="text-3xl font-bold text-green-600">
              {dashboard.applications?.selected}
            </h2>
          </div>

          <div>
            <p className="text-gray-500">Rejected</p>
            <h2 className="text-3xl font-bold text-red-600">
              {dashboard.applications?.rejected}
            </h2>
          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default StudentDashboard;