import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import { Loader2 } from "lucide-react";

function CandidateDetails() {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCandidate();
  }, []);

  const fetchCandidate = async () => {
    try {
      const res = await api.get(`/applications/${id}/details`);

      setData(res.data);
      setStatus(res.data.application.status);

    } catch (err) {
      console.log(err);
      alert("Unable to load candidate.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async () => {
    try {

      await api.put(`/applications/${id}/status`, {
        status,
      });

      alert("Application Updated");

      fetchCandidate();

    } catch (err) {

      console.log(err);

      alert("Unable to update application.");

    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Loader2 className="animate-spin text-blue-600" size={45} />
      </div>
    );
  }

  const {
    candidate,
    job,
    resume,
    jobMatch,
    interview,
    application,
  } = data;

  return (
    <div className="space-y-8">

      {/* Candidate */}

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          Candidate Details
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <p className="text-gray-500">Name</p>

            <h2 className="text-xl font-bold">
              {candidate.fullname}
            </h2>

          </div>

          <div>

            <p className="text-gray-500">Email</p>

            <h2 className="text-xl font-bold">
              {candidate.email}
            </h2>

          </div>

        </div>

      </div>

      {/* Job */}

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <h2 className="text-2xl font-bold mb-6">
          Applied Job
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <p className="text-gray-500">Title</p>

            <h3 className="font-semibold">
              {job.title}
            </h3>

          </div>

          <div>

            <p className="text-gray-500">Company</p>

            <h3 className="font-semibold">
              {job.company}
            </h3>

          </div>

          <div>

            <p className="text-gray-500">Location</p>

            <h3 className="font-semibold">
              {job.location}
            </h3>

          </div>

          <div>

            <p className="text-gray-500">Experience</p>

            <h3 className="font-semibold">
              {job.experience}
            </h3>

          </div>

        </div>

      </div>

      {/* Resume */}

      {resume && (

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-6">
            Resume Analysis
          </h2>

          <p><b>Resume Score :</b> {resume.resumeScore}%</p>

          <p className="mt-4">
            <b>Summary :</b><br />
            {resume.summary}
          </p>

          <div className="mt-6">

            <h3 className="font-bold mb-2">
              Skills Found
            </h3>

            <div className="flex flex-wrap gap-2">

              {resume.skillsFound.map((skill) => (

                <span
                  key={skill}
                  className="bg-green-100 text-green-700 px-3 py-1 rounded-full"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

          <div className="mt-6">

            <h3 className="font-bold mb-2">
              Missing Skills
            </h3>

            <div className="flex flex-wrap gap-2">

              {resume.missingSkills.map((skill) => (

                <span
                  key={skill}
                  className="bg-red-100 text-red-700 px-3 py-1 rounded-full"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        </div>

      )}

      {/* Job Match */}

      {jobMatch && (

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-6">
            Job Match
          </h2>

          <p>

            <b>Match Score :</b>

            {jobMatch.matchScore}%

          </p>

          <p className="mt-4">

            <b>Reason :</b>

            {jobMatch.reason}

          </p>

        </div>

      )}

      {/* Interview */}

      {interview && (

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-6">
            AI Interview
          </h2>

          <p>

            <b>Interview Score :</b>

            {interview.overallScore}%

          </p>

          <p className="mt-4">

            <b>Feedback :</b>

            {interview.overallFeedback}

          </p>

        </div>

      )}

      {/* Status */}

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <h2 className="text-2xl font-bold mb-5">
          Application Status
        </h2>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded-xl p-3"
        >
          <option>Applied</option>
          <option>Reviewed</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Selected</option>
        </select>

        <button
          onClick={updateStatus}
          className="ml-4 bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          Update Status
        </button>

      </div>

    </div>
  );
}

export default CandidateDetails;