function CompanyCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      <img
        src="https://logo.clearbit.com/google.com"
        alt="Google"
        className="w-16 h-16 mx-auto"
      />

      <h2 className="text-2xl font-bold mt-4">
        Google
      </h2>

      <p className="text-gray-500 mt-2">
        120 Open Positions
      </p>

      <button className="mt-5 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
        View Jobs
      </button>

    </div>
  );
}

export default CompanyCard;