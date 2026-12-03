import {
  X,
  Award,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Briefcase,
  FileText,
} from "lucide-react";

function ResumeAnalysisModal({ resume, onClose }) {
  if (!resume) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">

        {/* Header */}

        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white p-8 flex justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold">
              AI Resume Analysis
            </h1>

            <p className="mt-2 text-blue-100">
              Detailed AI Evaluation
            </p>

          </div>

          <button
            onClick={onClose}
            className="bg-white text-black rounded-full p-2 hover:scale-110 transition"
          >
            <X size={28} />
          </button>

        </div>

        <div className="p-10">

          {/* Resume Score */}

          <div className="flex justify-center">

            <div className="w-48 h-48 rounded-full border-[12px] border-blue-600 flex flex-col justify-center items-center shadow-lg">

              <Award
                size={35}
                className="text-blue-600"
              />

              <h1 className="text-5xl font-bold mt-3">

                {resume.resumeScore}

              </h1>

              <p className="text-gray-500">

                Score

              </p>

            </div>

          </div>

          {/* Summary */}

          <div className="bg-gray-50 rounded-3xl p-8 mt-10">

            <div className="flex items-center gap-3 mb-5">

              <FileText className="text-blue-600" />

              <h2 className="text-2xl font-bold">

                Summary

              </h2>

            </div>

            <p className="text-gray-700 leading-8">

              {resume.summary}

            </p>

          </div>

          {/* Skills */}

          <div className="grid lg:grid-cols-2 gap-8 mt-10">

            {/* Skills Found */}

            <div className="bg-green-50 rounded-3xl p-8">

              <div className="flex items-center gap-3">

                <CheckCircle className="text-green-600" />

                <h2 className="text-2xl font-bold text-green-700">

                  Skills Found

                </h2>

              </div>

              <div className="flex flex-wrap gap-3 mt-6">

                {resume.skillsFound?.map((skill, index) => (

                  <span
                    key={index}
                    className="bg-green-600 text-white px-4 py-2 rounded-full"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

            {/* Missing Skills */}

            <div className="bg-red-50 rounded-3xl p-8">

              <div className="flex items-center gap-3">

                <AlertCircle className="text-red-600" />

                <h2 className="text-2xl font-bold text-red-700">

                  Missing Skills

                </h2>

              </div>

              <div className="flex flex-wrap gap-3 mt-6">

                {resume.missingSkills?.map((skill, index) => (

                  <span
                    key={index}
                    className="bg-red-600 text-white px-4 py-2 rounded-full"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          </div>

          {/* Strengths & Weaknesses */}

          <div className="grid lg:grid-cols-2 gap-8 mt-10">

            <div className="bg-blue-50 rounded-3xl p-8">

              <h2 className="text-2xl font-bold text-blue-700 mb-5">

                Strengths

              </h2>

              <ul className="space-y-3">

                {resume.strengths?.map((item, index) => (

                  <li key={index}>
                    ✅ {item}
                  </li>

                ))}

              </ul>

            </div>

            <div className="bg-yellow-50 rounded-3xl p-8">

              <h2 className="text-2xl font-bold text-yellow-700 mb-5">

                Weaknesses

              </h2>

              <ul className="space-y-3">

                {resume.weaknesses?.map((item, index) => (

                  <li key={index}>
                    ⚠ {item}
                  </li>

                ))}

              </ul>

            </div>

          </div>

          {/* Suggestions */}

          <div className="bg-purple-50 rounded-3xl p-8 mt-10">

            <div className="flex items-center gap-3">

              <Lightbulb className="text-purple-700" />

              <h2 className="text-2xl font-bold text-purple-700">

                AI Suggestions

              </h2>

            </div>

            <ul className="space-y-3 mt-6">

              {resume.suggestions?.map((item, index) => (

                <li key={index}>
                  💡 {item}
                </li>

              ))}

            </ul>

          </div>

          {/* Recommended Roles */}

          <div className="bg-cyan-50 rounded-3xl p-8 mt-10">

            <div className="flex items-center gap-3">

              <Briefcase className="text-cyan-700" />

              <h2 className="text-2xl font-bold text-cyan-700">

                Recommended Roles

              </h2>

            </div>

            <div className="flex flex-wrap gap-4 mt-6">

              {resume.recommendedRoles?.map((role, index) => (

                <span
                  key={index}
                  className="bg-cyan-600 text-white px-5 py-3 rounded-full font-semibold"
                >
                  {role}
                </span>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ResumeAnalysisModal;