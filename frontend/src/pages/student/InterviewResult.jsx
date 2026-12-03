import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../services/api";
import { Trophy, CheckCircle } from "lucide-react";

function InterviewResult() {
  const { interviewId } = useParams();

  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInterview();
  }, []);

  const fetchInterview = async () => {
    try {
      const res = await api.get(`/interviews/${interviewId}`);

      console.log("Interview Result:", res.data);

      if (res.data.success) {
        setInterview(res.data.interview);
      } else {
        alert("Interview not found.");
      }
    } catch (err) {
      console.log(err);
      console.log(err.response);

      alert(
        err.response?.data?.message ||
        err.message ||
        "Unable to load result."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-xl">
        Loading Result...
      </div>
    );
  }

  if (!interview) {
    return (
      <div className="text-center py-20 text-red-600 text-xl">
        Interview not found.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl p-10">
        <div className="text-center">
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <Trophy size={45} className="text-yellow-500" />
          </div>

          <h1 className="text-4xl font-bold mt-6">
            Interview Completed
          </h1>

          <p className="text-gray-500 mt-3">
            Your AI Interview has been evaluated successfully.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="bg-blue-50 rounded-2xl p-8">
            <h2 className="text-xl font-semibold">
              Overall Score
            </h2>

            <h1 className="text-6xl font-bold text-blue-600 mt-5">
              {interview.overallScore}/100
            </h1>
          </div>

          <div className="bg-green-50 rounded-2xl p-8">
            <h2 className="text-xl font-semibold">
              Status
            </h2>

            <div className="flex items-center gap-3 mt-5">
              <CheckCircle className="text-green-600" />

              <span className="text-green-700 font-semibold">
                {interview.status}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-slate-100 rounded-2xl p-8 mt-10">
          <h2 className="text-2xl font-bold mb-4">
            AI Feedback
          </h2>

          <p className="leading-8 text-gray-700">
            {interview.overallFeedback}
          </p>
        </div>

        <div className="text-center mt-10">
          <Link
            to="/dashboard/student/interview"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl"
          >
            Back to Interviews
          </Link>
        </div>
      </div>
    </div>
  );
}

export default InterviewResult;