import { useEffect, useMemo, useState } from "react";
import {
  Search,
  MapPin,
  Building2,
  Briefcase,
  IndianRupee,
} from "lucide-react";
import api from "../../services/api";

function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [applyingJobId, setApplyingJobId] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await api.get("/jobs");
      setJobs(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  const applyJob = async (jobId) => {
  try {
    setApplyingJobId(jobId);

    const response = await api.post(
      `/applications/${jobId}/apply`
    );

    alert(response.data.message);

  } catch (error) {
    console.log(error.response);

    alert(
      error.response?.data?.message ||
      "Unable to apply."
    );

  } finally {
    setApplyingJobId(null);
  }
};

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const value = search.toLowerCase();

      return (
        job.title?.toLowerCase().includes(value) ||
        job.company?.toLowerCase().includes(value) ||
        job.location?.toLowerCase().includes(value)
      );
    });
  }, [jobs, search]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <h1 className="text-3xl font-bold">
          Loading Jobs...
        </h1>
      </div>
    );
  }

  return (
    <div>

      {/* Header */}

      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 rounded-3xl p-10 text-white shadow-xl">

        <h1 className="text-4xl font-bold">
          Find Your Dream Job 🚀
        </h1>

        <p className="mt-3 text-blue-100 text-lg">
          Search and apply for jobs powered by AI.
        </p>

        <div className="mt-8 bg-white rounded-2xl flex items-center px-5 py-4">

          <Search className="text-gray-500" />

          <input
            type="text"
            placeholder="Search by title, company or location..."
            className="ml-4 flex-1 outline-none text-black"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

      </div>

      {/* Job Cards */}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10">

        {filteredJobs.length === 0 ? (

          <div className="col-span-full bg-white rounded-3xl shadow-lg p-12 text-center">

            <h2 className="text-3xl font-bold">
              No Jobs Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try another search.
            </p>

          </div>

        ) : (

          filteredJobs.map((job) => (

            <div
              key={job._id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >

              <div className="h-3 bg-gradient-to-r from-blue-600 to-cyan-500"></div>

              <div className="p-7">

                <h2 className="text-2xl font-bold">
                  {job.title}
                </h2>

                <div className="mt-6 space-y-3 text-gray-600">

                  <div className="flex items-center gap-3">

                    <Building2 size={18} />

                    {job.company}

                  </div>

                  <div className="flex items-center gap-3">

                    <MapPin size={18} />

                    {job.location}

                  </div>

                  <div className="flex items-center gap-3">

                    <IndianRupee size={18} />

                    {job.salary || "Negotiable"}

                  </div>

                  <div className="flex items-center gap-3">

                    <Briefcase size={18} />

                    {job.jobType || "Full Time"}

                  </div>

                </div>

                <p className="mt-6 text-gray-500 line-clamp-4">

                  {job.description}

                </p>

                <button
                  onClick={() => applyJob(job._id)}
                  disabled={
                    applyingJobId === job._id
                  }
                  className="mt-8 w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-105 transition-all text-white py-3 rounded-xl font-semibold"
                >

                  {applyingJobId === job._id
                    ? "Applying..."
                    : "Apply Now"}

                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default JobsPage;