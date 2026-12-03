import { Link } from "react-router-dom";
import heroImage from "../../assets/hero.png";

function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Hero Content */}
      <div className="relative z-10 w-full min-h-screen flex items-center px-24">

        <div className="max-w-2xl ">

          <h1 className="text-6xl font-extrabold leading-tight text-white">
            Find Your
            <span className="text-blue-400"> Dream Job </span>
            <br />
            With AI
          </h1>

          <p className="mt-6 text-xl text-gray-200 leading-9">
            HireAI helps you analyze your resume,
            match it with jobs, and prepare for interviews
            using Artificial Intelligence.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-5">

            <Link
              to="/resume"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-300"
            >
              Upload Resume
            </Link>

            <Link
              to="/jobs"
              className="border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-black transition duration-300"
            >
              Browse Jobs
            </Link>

          </div>

          {/* Statistics */}
          <div className="mt-12 flex gap-12">

            <div>
              <h2 className="text-4xl font-bold text-blue-400">
                500+
              </h2>
              <p className="text-gray-300">
                Companies
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-blue-400">
                15K+
              </h2>
              <p className="text-gray-300">
                Jobs
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-blue-400">
                10K+
              </h2>
              <p className="text-gray-300">
                Users
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;