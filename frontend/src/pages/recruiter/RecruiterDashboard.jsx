import { useEffect, useState } from "react";
import {
  Briefcase,
  Users,
  FileCheck,
  TrendingUp,
  PlusCircle,
  Eye,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function RecruiterDashboard() {
  const [stats, setStats] = useState({
    jobs: 0,
    applications: 0,
    interviews: 0,
    selected: 0,
  });

  const [recentJobs, setRecentJobs] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const jobsRes = await api.get("/jobs/my-jobs");
      const applicationsRes = await api.get("/applications");

      const jobs = jobsRes.data.jobs || [];
      const applications =
        applicationsRes.data.applications || [];

      setRecentJobs(jobs.slice(0, 5));
      setRecentApplications(applications.slice(0, 5));

      setStats({
        jobs: jobs.length,
        applications: applications.length,
        interviews: applications.filter(
          (a) => a.status === "Interview"
        ).length,
        selected: applications.filter(
          (a) => a.status === "Selected"
        ).length,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const cards = [
    {
      title: "Jobs Posted",
      value: stats.jobs,
      color: "from-blue-600 to-cyan-500",
      icon: Briefcase,
    },
    {
      title: "Applications",
      value: stats.applications,
      color: "from-green-600 to-emerald-500",
      icon: Users,
    },
    {
      title: "Interviews",
      value: stats.interviews,
      color: "from-purple-600 to-pink-500",
      icon: FileCheck,
    },
    {
      title: "Selected",
      value: stats.selected,
      color: "from-orange-500 to-yellow-500",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-8">

      {/* Banner */}

      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 rounded-3xl p-10 text-white shadow-xl">

        <h1 className="text-4xl font-bold">

          Welcome Recruiter 👋

        </h1>

        <p className="mt-3 text-blue-100 text-lg">

          Manage jobs, applications and interview
          results from one dashboard.

        </p>

        <Link
          to="/dashboard/recruiter/post-job"
          className="inline-flex items-center gap-3 bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold mt-8 hover:scale-105 transition"
        >
          <PlusCircle size={22} />
          Post New Job
        </Link>

      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white rounded-3xl shadow-lg p-6"
            >
              <div className="flex justify-between items-center">

                <div>

                  <p className="text-gray-500">

                    {card.title}

                  </p>

                  <h2 className="text-5xl font-bold mt-4">

                    {card.value}

                  </h2>

                </div>

                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${card.color} flex items-center justify-center`}
                >
                  <Icon
                    size={30}
                    className="text-white"
                  />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* Bottom */}

      <div className="grid xl:grid-cols-2 gap-8">

        {/* Recent Jobs */}

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-2xl font-bold">

              Recent Jobs

            </h2>

            <Link
              to="/dashboard/recruiter/jobs"
              className="text-blue-600 font-semibold"
            >
              View All
            </Link>

          </div>

          {recentJobs.length === 0 ? (

            <p className="text-gray-500">

              No jobs posted yet.

            </p>

          ) : (

            recentJobs.map((job) => (

              <div
                key={job._id}
                className="flex justify-between items-center border-b py-5"
              >
                <div>

                  <h3 className="font-bold">

                    {job.title}

                  </h3>

                  <p className="text-gray-500">

                    {job.company}

                  </p>

                </div>

                <Eye className="text-blue-600" />

              </div>

            ))

          )}

        </div>

        {/* Recent Applications */}

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-2xl font-bold">

              Recent Applications

            </h2>

            <Link
              to="/dashboard/recruiter/applications"
              className="text-blue-600 font-semibold"
            >
              View All
            </Link>

          </div>

          {recentApplications.length === 0 ? (

            <p className="text-gray-500">

              No applications received.

            </p>

          ) : (

            recentApplications.map((app) => (

              <div
                key={app._id}
                className="flex justify-between items-center border-b py-5"
              >
                <div>

                  <h3 className="font-bold">

                    {app.applicant?.fullname}

                  </h3>

                  <p className="text-gray-500">

                    {app.job?.title}

                  </p>

                </div>

                <div className="flex items-center gap-2">

                  <Clock size={18} />

                  <span>{app.status}</span>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default RecruiterDashboard;