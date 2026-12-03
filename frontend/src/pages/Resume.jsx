import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function Resume() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const uploadResume = async () => {
    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);

      const response = await api.post(
        "/resume/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(response.data);
      alert("Resume Uploaded Successfully");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 flex justify-center py-12">

        <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-3xl">

          <h1 className="text-3xl font-bold text-blue-600 mb-8">
            Resume Analyzer
          </h1>

          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="mb-6"
          />

          <button
            onClick={uploadResume}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            {loading ? "Uploading..." : "Upload Resume"}
          </button>

          {result && (
            <div className="mt-10">

              <h2 className="text-2xl font-bold mb-4">
                AI Resume Analysis
              </h2>

              <pre className="bg-gray-100 p-4 rounded overflow-auto">
                {JSON.stringify(result, null, 2)}
              </pre>

            </div>
          )}

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Resume;