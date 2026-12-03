function SearchBar({ jobTitle, setJobTitle }) {

  return (
    <section className="bg-white py-12 shadow-lg">

      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-8">
          Search Your Dream Job
        </h2>

        <div className="flex gap-4">

          <input
            type="text"
            placeholder="Job Title"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="flex-1 border rounded-lg px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            className="bg-blue-600 text-white px-8 rounded-lg"
          >
            Search
          </button>

        </div>

      </div>

    </section>
  );
}

export default SearchBar;