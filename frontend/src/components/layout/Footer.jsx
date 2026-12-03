import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-8 grid grid-cols-4 gap-10">

        {/* Logo */}

        <div>

          <h2 className="text-3xl font-bold text-blue-500">
            HireAI
          </h2>

          <p className="mt-4 text-gray-400 leading-7">
            AI-powered job portal that helps users
            find jobs, analyze resumes, and prepare
            for interviews.
          </p>

        </div>

        {/* Quick Links */}

        <div>

          <h3 className="text-xl font-semibold mb-5">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3">

            <Link to="/">Home</Link>

            <Link to="/jobs">Jobs</Link>

            <Link to="/resume">Resume Analyzer</Link>

            <Link to="/interview">AI Interview</Link>

          </div>

        </div>

        {/* Company */}

        <div>

          <h3 className="text-xl font-semibold mb-5">
            Company
          </h3>

          <div className="flex flex-col gap-3">

            <Link to="#">About Us</Link>

            <Link to="#">Privacy Policy</Link>

            <Link to="#">Terms & Conditions</Link>

            <Link to="#">Contact Us</Link>

          </div>

        </div>

        {/* Contact */}

        <div>

          <h3 className="text-xl font-semibold mb-5">
            Contact
          </h3>

          <p className="text-gray-400">
            📧 support@hireai.com
          </p>

          <p className="text-gray-400 mt-3">
            📞 +91 9876543210
          </p>

          <p className="text-gray-400 mt-3">
            📍 Chandigarh, India
          </p>

        </div>

      </div>

      <hr className="border-gray-700 my-10" />

      <div className="text-center text-gray-400">

        © 2026 HireAI. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;