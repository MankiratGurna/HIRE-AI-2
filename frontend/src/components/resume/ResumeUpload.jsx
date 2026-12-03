import { useRef, useState } from "react";
import { UploadCloud, FileText } from "lucide-react";
import api from "../../services/api";

function ResumeUpload() {
  const fileInput = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleSelect = (e) => {
    if (e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a PDF resume.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", selectedFile);

    try {
      setUploading(true);

      const response = await api.post(
        "/resume/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(response.data.message);

      setSelectedFile(null);

      if (fileInput.current) {
        fileInput.current.value = "";
      }

    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Upload Failed"
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

      {/* Header */}

      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-8">

        <h2 className="text-3xl font-bold">
          Upload Resume
        </h2>

        <p className="mt-2 text-blue-100">
          Upload your latest resume for AI analysis.
        </p>

      </div>

      {/* Body */}

      <div className="p-10">

        <div
          onClick={() => fileInput.current.click()}
          className="border-2 border-dashed border-blue-400 rounded-3xl h-72 flex flex-col justify-center items-center cursor-pointer hover:bg-blue-50 transition"
        >

          <UploadCloud
            size={70}
            className="text-blue-600"
          />

          <h2 className="mt-5 text-2xl font-bold">

            Drag & Drop Resume

          </h2>

          <p className="mt-2 text-gray-500">

            or click to browse

          </p>

          <p className="mt-4 text-sm text-gray-400">

            PDF Only

          </p>

          <input
            ref={fileInput}
            type="file"
            accept=".pdf"
            hidden
            onChange={handleSelect}
          />

        </div>

        {selectedFile && (

          <div className="mt-8 bg-blue-50 rounded-2xl p-6 flex justify-between items-center">

            <div className="flex items-center gap-4">

              <FileText
                size={35}
                className="text-blue-600"
              />

              <div>

                <h3 className="font-bold">

                  {selectedFile.name}

                </h3>

                <p className="text-gray-500">

                  Ready to Upload

                </p>

              </div>

            </div>

            <button
              onClick={handleUpload}
              disabled={uploading}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >

              {uploading
                ? "Uploading..."
                : "Upload"}

            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default ResumeUpload;