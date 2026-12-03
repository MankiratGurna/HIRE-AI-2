import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { Brain, Trophy, Eye, Loader2 } from "lucide-react";

function InterviewResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      // Uses recruiter applications because interview
      // information already comes from Candidate Details.
      const res = await api.get("/applications");

      const completed = (res.data.applications || []).filter(
        (app) => app.status === "Selected" || app.status === "Interview"
      );

      setResults(completed);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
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

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          AI Interview Results
        </h1>

        <p className="text-gray-500 mt-2">
          Review candidates who reached the interview stage.
        </p>

      </div>

      {results.length === 0 ? (

        <div className="bg-white rounded-3xl shadow-xl p-12 text-center">

          <Brain
            size={60}
            className="mx-auto text-blue-600"
          />

          <h2 className="text-3xl font-bold mt-6">
            No Interview Results
          </h2>

          <p className="text-gray-500 mt-3">
            Completed interviews will appear here.
          </p>

        </div>

      ) : (

        <div className="grid lg:grid-cols-2 gap-8">

          {results.map((app) => (

            <div
              key={app.id}
              className="bg-white rounded-3xl shadow-xl p-8"
            >

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-2xl font-bold">
                    {app.applicant?.fullname}
                  </h2>

                  <p className="text-gray-500 mt-2">
                    {app.job?.title}
                  </p>

                  <p className="text-blue-600">
                    {app.job?.company}
                  </p>

                </div>

                <Trophy
                  size={40}
                  className="text-yellow-500"
                />

              </div>

              <div className="mt-8">

                <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-semibold">

                  {app.status}

                </span>

              </div>

              <Link
                to={`/dashboard/recruiter/candidate/${app.id}`}
                className="mt-8 inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:scale-105 transition"
              >

                <Eye size={18} />

                View Complete Report

              </Link>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default InterviewResults;