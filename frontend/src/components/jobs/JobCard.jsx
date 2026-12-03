function JobCard(props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      {/* Job Title */}
      <div className="flex justify-between items-center">

        <h2 className="text-2xl font-bold text-gray-800">
          {props.title}
        </h2>

        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap">
          {props.type}
        </span>

      </div>

      {/* Company */}
      <div className="mt-4">

        <h3 className="text-lg font-semibold text-blue-600">
          {props.company}
        </h3>

        <p className="text-gray-500">
          {props.location}
        </p>

      </div>

      {/* Description */}
      <p className="mt-5 text-gray-600 leading-7">
        {props.description}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mt-5">

        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          {props.skill1}
        </span>

        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
          {props.skill2}
        </span>

        <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
          {props.skill3}
        </span>

      </div>

      {/* Salary */}
      <div className="flex justify-between items-center mt-8">

        <div>

          <p className="text-gray-500">
            Salary
          </p>

          <h2 className="text-2xl font-bold text-blue-600">
            {props.salary}
          </h2>

        </div>

        <button className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition duration-300">
          Apply Now
        </button>

      </div>

    </div>
  );
}

export default JobCard;