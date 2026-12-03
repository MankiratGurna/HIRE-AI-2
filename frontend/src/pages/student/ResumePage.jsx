import ResumeUpload from "../../components/resume/ResumeUpload";
import ResumeHistory from "../../components/resume/ResumeHistory";

function ResumePage() {
  return (
    <div>

      {/* Page Heading */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          Resume Management
        </h1>

        <p className="text-gray-500 mt-2">
          Upload multiple resumes and analyze them using AI.
        </p>

      </div>

      {/* Upload Section */}

      <ResumeUpload />

      {/* History */}

      <div className="mt-10">

        <ResumeHistory />

      </div>

    </div>
  );
}

export default ResumePage;