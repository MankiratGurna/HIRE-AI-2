import { useEffect, useMemo, useState } from "react";
import {
  Search,
  MapPin,
  Briefcase,
  Users,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);

      const response = await api.get("/jobs/my-jobs");

      setJobs(response.data.jobs || []);

    } catch (error) {

      console.log(error);

      alert("Unable to load jobs.");

    } finally {

      setLoading(false);

    }
  };

  const deleteJob = async (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      setDeleting(jobId);

      await api.delete(`/jobs/${jobId}`);

      setJobs((prev) =>
        prev.filter((job) => job._id !== jobId)
      );

      alert("Job deleted successfully.");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
          "Unable to delete job."
      );

    } finally {

      setDeleting(null);

    }
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const keyword = search.toLowerCase();

      return (
        job.title?.toLowerCase().includes(keyword) ||
        job.company?.toLowerCase().includes(keyword) ||
        job.location?.toLowerCase().includes(keyword)
      );
    });
  }, [jobs, search]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <h1 className="text-3xl font-bold">
          Loading Jobs...
        </h1>
      </div>
    );
  }
  return (
  <div>

    {/* Header */}

    <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 rounded-3xl p-10 text-white shadow-xl">

      <h1 className="text-4xl font-bold">
        Manage Jobs
      </h1>

      <p className="mt-3 text-blue-100">
        View and manage all your posted jobs.
      </p>

      <div className="mt-8 bg-white rounded-2xl flex items-center px-5 py-4">

        <Search className="text-gray-500" />

        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 ml-4 outline-none text-black"
        />

      </div>

    </div>

    {/* Cards */}

    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10">

      {filteredJobs.length === 0 ? (

        <div className="col-span-full bg-white rounded-3xl shadow-xl p-12 text-center">

          <h2 className="text-3xl font-bold">
            No Jobs Found
          </h2>

        </div>

      ) : (

        filteredJobs.map((job) => (

          <div
            key={job._id}
            className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition"
          >

            <div className="h-2 bg-gradient-to-r from-blue-700 to-cyan-500"></div>

            <div className="p-8">

              <h2 className="text-2xl font-bold">
                {job.title}
              </h2>

              <div className="space-y-4 mt-6">

                <div className="flex items-center gap-3">
                  <Briefcase size={18} />
                  <span>{job.company}</span>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin size={18} />
                  <span>{job.location}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Users size={18} />
                  <span>{job.applicationCount || 0} Applications</span>
                </div>

              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">

                {/* Edit */}

                <Link
                  to={`/dashboard/recruiter/edit-job/${job._id}`}
                  className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl font-semibold transition"
                >
                  <Pencil size={18} />
                  Edit
                </Link>

                {/* Delete */}

                <button
                  onClick={() => deleteJob(job._id)}
                  disabled={deleting === job._id}
                  className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
                >
                  <Trash2 size={18} />

                  {deleting === job._id
                    ? "Deleting..."
                    : "Delete"}

                </button>

                {/* Applications */}

                <Link
                  to={`/dashboard/recruiter/applications?job=${job._id}`}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold transition"
                >
                  <Eye size={18} />
                  Applications
                </Link>

              </div>

            </div>

          </div>

        ))

      )}

    </div>

  </div>
);

}

export default ManageJobs;