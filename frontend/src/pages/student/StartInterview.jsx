import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import { Loader2, PlayCircle } from "lucide-react";

function StartInterview() {
  const { jobId } = useParams();
  console.log("jobId:", jobId);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [resume, setResume] = useState(null);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchLatestResume();
  }, []);

  const fetchLatestResume = async () => {
    try {
      const res = await api.get("/resume/history");

      if (res.data.resumes && res.data.resumes.length > 0) {
        setResume(res.data.resumes[0]);
        console.log("Resume:", res.data.resumes[0]);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const startInterview = async () => {
    try {
      setGenerating(true);

      const response = await api.post("/interviews/generate", {
        jobId,
        resumeId: resume.id,
      });

      alert(response.data.message);

      navigate(
        `/dashboard/student/interview/${response.data.interview.id}`
      );
    } 
    catch (err) {
  console.log(err);
  console.log(err.response?.data);

  alert(
    JSON.stringify(err.response?.data, null, 2)
  );

    } 
    finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Loader2 className="animate-spin text-blue-600" size={50} />
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="bg-white rounded-3xl shadow-xl p-12 text-center">

        <h1 className="text-3xl font-bold text-red-600">
          Resume Required
        </h1>

        <p className="mt-4 text-gray-500">
          Upload a resume before starting an interview.
        </p>

      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">

      <div className="bg-white rounded-3xl shadow-xl p-10">

        <h1 className="text-4xl font-bold">
          AI Interview
        </h1>

        <p className="mt-4 text-gray-600">
          Your interview questions will be generated using your
          uploaded resume and the selected job.
        </p>

        <div className="mt-10 bg-slate-100 rounded-2xl p-6">

          <h2 className="font-semibold text-lg">
            Resume Selected
          </h2>

          <p className="mt-2 text-blue-600 font-medium">
            {resume.filename}
          </p>

          <p className="mt-2 text-gray-600">
            Resume Score : {resume.resumeScore}/100
          </p>

        </div>

        <button
          onClick={startInterview}
          disabled={generating}
          className="w-full mt-10 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-3 hover:scale-105 transition"
        >
          {generating ? (
            <>
              <Loader2 className="animate-spin" size={22} />
              Generating Interview...
            </>
          ) : (
            <>
              <PlayCircle size={24} />
              Start Interview
            </>
          )}
        </button>

      </div>

    </div>
  );
}

export default StartInterview;