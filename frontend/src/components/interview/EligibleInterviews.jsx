import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Building2,
  MapPin,
  Calendar,
  PlayCircle,
  ClipboardCheck,
} from "lucide-react";
import api from "../../services/api";

function EligibleInterviews() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEligibleApplications();
  }, []);

  const fetchEligibleApplications = async () => {
  try {
    const res = await api.get("/applications/my-applications");
    console.log(res.data);

    const eligible = (res.data.applications || []).filter(
      (app) => app.status === "Interview"
    );

    console.log("API Response:", res.data);
console.log("Applications:", res.data.applications);

(res.data.applications || []).forEach((app) => {
  console.log("Application:", app);
  console.log("Job:", app.job);
  console.log("Job id:", app.job?.id);
  console.log("Job _id:", app.job?._id);
});

    setApplications(eligible);
  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
};

  if (loading) {
    return (
      <div className="flex justify-center items-center h-72">
        <h1 className="text-2xl font-bold text-blue-600">
          Loading Interviews...
        </h1>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-xl p-12 text-center">

        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">

          <ClipboardCheck size={42} className="text-blue-600" />

        </div>

        <h2 className="text-3xl font-bold mt-6">

          No Interview Assigned

        </h2>

        <p className="text-gray-500 mt-3 max-w-md mx-auto">

          Once a recruiter reviews your application and
          schedules an interview, it will appear here.

        </p>

      </div>
    );
  }

  return (
    <div>

      <div className="mb-8">

        <h1 className="text-4xl font-bold">

          AI Interviews

        </h1>

        <p className="text-gray-500 mt-2">

          Start AI interviews assigned by recruiters.

        </p>

      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        {applications.map((app) => (

          <div
            key={app._id}
            className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition overflow-hidden"
          >

            <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500"></div>

            <div className="p-8">

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-2xl font-bold">

                    {app.job?.title}

                  </h2>

                  <p className="text-blue-600 font-semibold mt-2">

                    Interview Ready

                  </p>

                </div>

                <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">

                  {app.status}

                </div>

              </div>

              <div className="space-y-4 mt-8">

                <div className="flex items-center gap-3 text-gray-600">

                  <Building2 size={18} />

                  {app.job?.company}

                </div>

                <div className="flex items-center gap-3 text-gray-600">

                  <MapPin size={18} />

                  {app.job?.location || "Remote"}

                </div>

                <div className="flex items-center gap-3 text-gray-600">

                  <Briefcase size={18} />

                  {app.job?.jobType}

                </div>

                <div className="flex items-center gap-3 text-gray-600">

                  <Calendar size={18} />

                  Applied on{" "}
                  {new Date(app.createdAt).toLocaleDateString()}

                </div>

              </div>

              <div className="mt-10">

                
                
                
                <Link
                  to={`/dashboard/student/interview/start/${app.job.id}`}
                  className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white rounded-xl py-4 flex items-center justify-center gap-3 font-semibold hover:scale-105 transition"
                >

                  <PlayCircle size={22} />

                  Start AI Interview

                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default EligibleInterviews;