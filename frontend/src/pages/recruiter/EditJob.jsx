import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
    jobType: "",
    description: "",
  });

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const res = await api.get(`/jobs/${id}`);

      setFormData({
        title: res.data.title || "",
        company: res.data.company || "",
        location: res.data.location || "",
        salary: res.data.salary || "",
        experience: res.data.experience || "",
        jobType: res.data.jobType || "",
        description: res.data.description || "",
      });
    } catch (err) {
      console.log(err);
      alert("Unable to load job.");
      navigate("/dashboard/recruiter/manage-jobs");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const updateJob = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      await api.put(`/jobs/${id}`, formData);

      alert("Job updated successfully.");

      navigate("/dashboard/recruiter/manage-jobs");
    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.message ||
          "Unable to update job."
      );
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <h1 className="text-3xl font-bold">
          Loading Job...
        </h1>
      </div>
    );
  }
    return (
    <div className="max-w-5xl mx-auto">

      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 rounded-3xl p-10 text-white shadow-xl mb-8">

        <h1 className="text-4xl font-bold">
          Edit Job
        </h1>

        <p className="mt-3 text-blue-100">
          Update your job details.
        </p>

      </div>

      <form
        onSubmit={updateJob}
        className="bg-white rounded-3xl shadow-xl p-10"
      >

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="font-semibold">
              Job Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-4 outline-none"
              required
            />

          </div>

          <div>

            <label className="font-semibold">
              Company
            </label>

            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-4 outline-none"
              required
            />

          </div>

          <div>

            <label className="font-semibold">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-4 outline-none"
              required
            />

          </div>

          <div>

            <label className="font-semibold">
              Salary
            </label>

            <input
              type="text"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-4 outline-none"
              required
            />

          </div>

          <div>

            <label className="font-semibold">
              Experience
            </label>

            <input
              type="text"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-4 outline-none"
              required
            />

          </div>

          <div>

            <label className="font-semibold">
              Job Type
            </label>

            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-4 outline-none"
            >
              <option value="">Select Job Type</option>
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
              <option value="Internship">Internship</option>
              <option value="Remote">Remote</option>
            </select>

          </div>

        </div>

        <div className="mt-6">

          <label className="font-semibold">
            Job Description
          </label>

          <textarea
            rows={8}
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full mt-2 border rounded-xl p-4 outline-none resize-none"
            required
          />

        </div>

        <div className="flex justify-end gap-4 mt-10">

          <button
            type="button"
            onClick={() => navigate("/dashboard/recruiter/manage-jobs")}
            className="px-8 py-4 rounded-xl bg-gray-200 hover:bg-gray-300 font-semibold"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={updating}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {updating ? "Updating..." : "Update Job"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditJob;