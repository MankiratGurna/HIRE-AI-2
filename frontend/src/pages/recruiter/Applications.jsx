import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../../services/api";
import {
  Briefcase,
  User,
  Calendar,
  Eye,
  Loader2,
} from "lucide-react";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const jobId = searchParams.get("job");

  useEffect(() => {
    fetchApplications();
  }, [jobId]);

  const fetchApplications = async () => {
    try {
      const res = await api.get("/applications");

      let data = res.data.applications || [];

      // Filter applications for selected job
      if (jobId) {
        data = data.filter(
          (app) => app.job?.id === jobId
        );
      }

      setApplications(data);
    } catch (err) {
      console.log(err);
      alert("Unable to load applications.");
    } finally {
      setLoading(false);
    }
  };

  const badgeColor = (status) => {
    switch (status) {
      case "Applied":
        return "bg-blue-100 text-blue-700";
      case "Reviewed":
        return "bg-yellow-100 text-yellow-700";
      case "Interview":
        return "bg-purple-100 text-purple-700";
      case "Selected":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Loader2 className="animate-spin text-blue-600" size={45} />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Applications
          </h1>

          <p className="text-gray-500">
            Candidates who applied to your jobs
          </p>
        </div>

        <div className="bg-blue-600 text-white px-5 py-3 rounded-xl">
          {applications.length} Applications
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
          <Briefcase
            className="mx-auto text-blue-600 mb-4"
            size={55}
          />

          <h2 className="text-2xl font-bold">
            No Applications Yet
          </h2>

          <p className="text-gray-500 mt-3">
            Applications will appear here.
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {applications.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-3xl shadow-lg p-7"
            >
              <div className="flex justify-between">
                <div>
                  <h2 className="text-2xl font-bold">
                    {app.job?.title}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {app.job?.company}
                  </p>
                </div>

                <span
                  className={`px-5 py-2 rounded-full font-semibold ${badgeColor(
                    app.status
                  )}`}
                >
                  {app.status}
                </span>
              </div>

              <div className="grid md:grid-cols-3 gap-5 mt-8">
                <div className="flex items-center gap-3">
                  <User className="text-blue-600" />

                  <div>
                    <p className="text-gray-500 text-sm">
                      Applicant
                    </p>

                    <p className="font-semibold">
                      {app.applicant?.fullname}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="text-blue-600" />

                  <div>
                    <p className="text-gray-500 text-sm">
                      Applied On
                    </p>

                    <p className="font-semibold">
                      {new Date(app.appliedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Briefcase className="text-blue-600" />

                  <div>
                    <p className="text-gray-500 text-sm">
                      Job Type
                    </p>

                    <p className="font-semibold">
                      {app.job?.jobType}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-8">
                <Link
                  to={`/dashboard/recruiter/candidate/${app.id}`}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:scale-105 transition"
                >
                  <Eye size={18} />
                  View Candidate
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Applications;