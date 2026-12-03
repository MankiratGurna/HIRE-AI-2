import { useState, useEffect } from "react";
import { User, Mail, Building2, Phone, MapPin } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function RecruiterProfile() {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    company: "",
    phone: "",
    location: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullname: user.fullname || "",
        email: user.email || "",
        company: user.company || "",
        phone: user.phone || "",
        location: user.location || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="space-y-8">

      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 rounded-3xl p-10 text-white">

        <h1 className="text-4xl font-bold">
          Recruiter Profile
        </h1>

        <p className="text-blue-100 mt-2">
          View your recruiter information.
        </p>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-10">

        <div className="grid md:grid-cols-2 gap-8">

          <div>

            <label className="font-semibold">
              Full Name
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <User className="text-blue-600"/>

              <input
                className="w-full p-4 outline-none"
                name="fullname"
                value={formData.fullname}
                onChange={handleChange}
              />

            </div>

          </div>

          <div>

            <label className="font-semibold">
              Email
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <Mail className="text-blue-600"/>

              <input
                className="w-full p-4 outline-none"
                value={formData.email}
                disabled
              />

            </div>

          </div>

          <div>

            <label className="font-semibold">
              Company
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <Building2 className="text-blue-600"/>

              <input
                className="w-full p-4 outline-none"
                name="company"
                value={formData.company}
                onChange={handleChange}
              />

            </div>

          </div>

          <div>

            <label className="font-semibold">
              Phone
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <Phone className="text-blue-600"/>

              <input
                className="w-full p-4 outline-none"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />

            </div>

          </div>

          <div className="md:col-span-2">

            <label className="font-semibold">
              Location
            </label>

            <div className="flex items-center border rounded-xl mt-2 px-4">

              <MapPin className="text-blue-600"/>

              <input
                className="w-full p-4 outline-none"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />

            </div>

          </div>

        </div>

        <div className="mt-10">

          <button
            disabled
            className="bg-gray-400 text-white px-8 py-4 rounded-xl cursor-not-allowed"
          >
            Update Profile (Backend API Required)
          </button>

        </div>

      </div>

    </div>
  );
}

export default RecruiterProfile;