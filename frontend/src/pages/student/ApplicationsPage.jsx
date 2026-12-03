import { useEffect, useState } from "react";
import {
  Building2,
  Calendar,
  Briefcase,
  Search,
} from "lucide-react";
import api from "../../services/api";

function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await api.get("/applications/my-applications");
      setApplications(response.data.applications || []);
    } catch (error) {
      console.log(error);
      alert("Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "applied":
        return "bg-yellow-100 text-yellow-700";

      case "reviewed":
        return "bg-blue-100 text-blue-700";

      case "interview":
        return "bg-purple-100 text-purple-700";

      case "selected":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredApplications = applications.filter((application) => {
    const keyword = search.toLowerCase();

    return (
      application.job?.title?.toLowerCase().includes(keyword) ||
      application.job?.company?.toLowerCase().includes(keyword)
    );
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <h1 className="text-3xl font-bold">
          Loading Applications...
        </h1>
      </div>
    );
  }

  return (
    <div>

      {/* Header */}

      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 rounded-3xl p-10 text-white shadow-xl">

        <h1 className="text-4xl font-bold">
          My Applications 📋
        </h1>

        <p className="mt-3 text-blue-100">
          Track all your job applications.
        </p>

        <div className="mt-8 bg-white rounded-2xl flex items-center px-5 py-4">

          <Search className="text-gray-500" />

          <input
            type="text"
            placeholder="Search applications..."
            className="ml-4 flex-1 outline-none text-black"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      {/* Cards */}

      <div className="grid lg:grid-cols-2 gap-8 mt-10">

        {filteredApplications.length === 0 ? (

          <div className="col-span-full bg-white rounded-3xl shadow-xl p-12 text-center">

            <h2 className="text-3xl font-bold">
              No Applications Found
            </h2>

            <p className="mt-3 text-gray-500">
              Apply for jobs to see them here.
            </p>

          </div>

        ) : (

          filteredApplications.map((application) => (

            <div
              key={application._id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden"
            >

              <div className="h-2 bg-gradient-to-r from-blue-600 to-cyan-500"></div>

              <div className="p-8">

                <h2 className="text-2xl font-bold">

                  {application.job?.title}

                </h2>

                <div className="space-y-4 mt-6">

                  <div className="flex items-center gap-3 text-gray-600">

                    <Building2 size={18} />

                    {application.job?.company}

                  </div>

                  <div className="flex items-center gap-3 text-gray-600">

                    <Briefcase size={18} />

                    {application.job?.jobType}

                  </div>

                  <div className="flex items-center gap-3 text-gray-600">

                    <Calendar size={18} />

                    {new Date(
                      application.createdAt
                    ).toLocaleDateString()}

                  </div>

                </div>

                <div className="mt-8 flex justify-between items-center">

                  <span
                    className={`px-5 py-2 rounded-full font-semibold ${getStatusColor(
                      application.status
                    )}`}
                  >
                    {application.status}
                  </span>

                  <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl hover:scale-105 transition">

                    View Details

                  </button>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default ApplicationsPage;