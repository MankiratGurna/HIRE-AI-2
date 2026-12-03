import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { MapPin, Building2, Briefcase } from "lucide-react";

function Jobs() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await api.get("/jobs");

      console.log(res.data[0]);

      setJobs(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const applyJob = () => {
  navigate("/login");
};

  if (loading) {
    return (
      <div className="text-center py-20 text-2xl">
        Loading Jobs...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">

      <h1 className="text-4xl font-bold mb-10">
        Latest Jobs
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {jobs.map((job) => (

          <div
            key={job._id}
            className="bg-white rounded-3xl shadow-xl p-8"
          >

            <h2 className="text-2xl font-bold">
              {job.title}
            </h2>

            <div className="flex items-center gap-2 mt-4">
              <Building2 size={18} />
              {job.company}
            </div>

            <div className="flex items-center gap-2 mt-3">
              <MapPin size={18} />
              {job.location}
            </div>

            <div className="flex items-center gap-2 mt-3">
              <Briefcase size={18} />
              {job.jobType}
            </div>

            <p className="mt-5 text-gray-600">
              {job.description}
            </p>

            <h3 className="mt-6 text-blue-600 font-bold text-xl">
              ₹{job.salary}
            </h3>

            <button
              onClick={() => applyJob(job._id)}
              className="mt-8 w-full bg-blue-600 text-white rounded-xl py-3"
            >
              Apply Now
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Jobs;