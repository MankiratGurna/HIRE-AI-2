import { useEffect, useState } from "react";
import {
  Calendar,
  Award,
  Eye,
  FileText,
} from "lucide-react";

import api from "../../services/api";
import ResumeAnalysisModal from "./ResumeAnalysisModal";

function ResumeHistory() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedResume, setSelectedResume] = useState(null);

  useEffect(() => {
    fetchResumeHistory();
  }, []);

  const fetchResumeHistory = async () => {
    try {
      const response = await api.get("/resume/history");

      setResumes(response.data.resumes || []);
    } catch (error) {
      console.log(error);
      alert("Unable to load resume history.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
        <h2 className="text-2xl font-bold">
          Loading Resume History...
        </h2>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-3xl shadow-xl p-8">

        <div className="flex justify-between items-center mb-8">

          <div>

            <h2 className="text-3xl font-bold">
              Resume History
            </h2>

            <p className="text-gray-500 mt-2">
              Your uploaded resumes with AI analysis.
            </p>

          </div>

          <div className="bg-blue-600 text-white rounded-xl px-6 py-3 font-bold">

            {resumes.length} Resume(s)

          </div>

        </div>

        {resumes.length === 0 ? (

          <div className="text-center py-16">

            <FileText
              size={70}
              className="mx-auto text-gray-400"
            />

            <h2 className="mt-5 text-2xl font-bold">

              No Resume Uploaded

            </h2>

            <p className="mt-2 text-gray-500">

              Upload your first resume to get AI analysis.

            </p>

          </div>

        ) : (

          <div className="grid lg:grid-cols-2 gap-8">

            {resumes.map((resume) => (

              <div
                key={resume.id}
                className="border rounded-3xl overflow-hidden hover:shadow-2xl transition duration-300"
              >

                {/* Top */}

                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-6">

                  <h2 className="text-2xl font-bold">

                    {resume.filename}

                  </h2>

                </div>

                {/* Body */}

                <div className="p-6">

                  <div className="flex items-center gap-3 text-gray-600">

                    <Calendar size={18} />

                    {new Date(
                      resume.uploadedAt
                    ).toLocaleDateString()}

                  </div>

                  <div className="flex items-center gap-3 mt-4">

                    <Award
                      size={22}
                      className="text-green-600"
                    />

                    <span className="font-bold">

                      Resume Score :

                    </span>

                    <span className="text-green-600 text-xl font-bold">

                      {resume.resumeScore}/100

                    </span>

                  </div>

                  <p className="mt-5 text-gray-600 line-clamp-3">

                    {resume.summary}

                  </p>

                  <button
                    onClick={() =>
                      setSelectedResume(resume)
                    }
                    className="mt-8 w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-3 hover:scale-105 transition"
                  >

                    <Eye size={20} />

                    View Full AI Analysis

                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      {selectedResume && (
        <ResumeAnalysisModal
          resume={selectedResume}
          onClose={() => setSelectedResume(null)}
        />
      )}
    </>
  );
}

export default ResumeHistory;