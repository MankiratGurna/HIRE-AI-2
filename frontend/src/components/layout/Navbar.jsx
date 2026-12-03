import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        
        <Link to="/" className="text-3xl font-bold text-blue-600">
          HireAI
        </Link>

        
        <div className="flex gap-8">

         <Link to="/" className="text-lg font-bold hover:text-blue-600 transition duration-300">
           Home
        </Link>

          <Link
            to="/jobs"
            className="text-lg font-bold hover:text-blue-600 transition duration-300"
          >
            Jobs
          </Link>

          <Link
            to="/resume"
            className="text-lg font-bold hover:text-blue-600 transition duration-300"
          >
            Resume Analyzer
          </Link>

         <Link to="/interview" className="text-lg font-bold hover:text-blue-600 transition duration-300">
           AI Interview
        </Link>

        </div>

       
        <div className="flex gap-4">

          <Link
            to="/login"
            className="px-6 py-2 rounded-lg border text-lg font-bold border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-6 py-2 rounded-lg text-lg font-bold bg-blue-600 text-white hover:bg-blue-700"
          >
            Signup
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;