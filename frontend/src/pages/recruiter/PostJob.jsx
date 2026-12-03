import { useState } from "react";
import { Briefcase, MapPin, IndianRupee, Clock } from "lucide-react";
import api from "../../services/api";

function PostJob() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    jobType: "Full-Time",
    experience: "",
    description: "",
    skills: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        ...formData,
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter((skill) => skill),
      };

      const response = await api.post("/jobs", payload);

      alert(response.data.message);

      setFormData({
        title: "",
        company: "",
        location: "",
        salary: "",
        jobType: "Full Time",
        experience: "",
        description: "",
        skills: "",
      });

    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.message ||
        "Unable to post job."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

      {/* Header */}

      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 rounded-3xl p-10 text-white shadow-xl mb-8">

        <h1 className="text-4xl font-bold">
          Post a New Job
        </h1>

        <p className="text-blue-100 mt-3 text-lg">
          Reach thousands of qualified candidates.
        </p>

      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl shadow-xl p-10 space-y-8"
      >

        <div className="grid md:grid-cols-2 gap-8">

          <div>

            <label className="font-semibold">
              Job Title
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <Briefcase className="text-blue-600" />

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-4 outline-none"
                placeholder="Backend Developer"
                required
              />

            </div>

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
              className="w-full border rounded-xl mt-2 p-4 outline-none"
              placeholder="Google"
              required
            />

          </div>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <div>

            <label className="font-semibold">
              Location
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <MapPin className="text-blue-600" />

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full p-4 outline-none"
                placeholder="Bangalore"
                required
              />

            </div>

          </div>

          <div>

            <label className="font-semibold">
              Salary
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <IndianRupee className="text-blue-600" />

              <input
                type="number"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                className="w-full p-4 outline-none"
                placeholder="1200000"
                required
              />

            </div>

          </div>

          <div>

            <label className="font-semibold">
              Experience
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <Clock className="text-blue-600" />

              <input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full p-4 outline-none"
                placeholder="2-4 Years"
                required
              />

            </div>

          </div>

        </div>

        <div>

          <label className="font-semibold">
            Job Type
          </label>

          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
            className="w-full border rounded-xl mt-2 p-4"
          >
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
          </select>

        </div>

        <div>

          <label className="font-semibold">
            Required Skills
          </label>

          <input
            type="text"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            className="w-full border rounded-xl mt-2 p-4"
            placeholder="Node.js, Express, MongoDB, React"
          />

          <p className="text-sm text-gray-500 mt-2">
            Separate skills using commas.
          </p>

        </div>

        <div>

          <label className="font-semibold">
            Job Description
          </label>

          <textarea
            rows={8}
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-xl mt-2 p-4 outline-none"
            placeholder="Write complete job description..."
            required
          />

        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 text-white py-4 rounded-2xl text-lg font-semibold hover:scale-[1.02] transition"
        >
          {loading ? "Posting Job..." : "Post Job"}
        </button>

      </form>

    </div>
  );
}

export default PostJob;