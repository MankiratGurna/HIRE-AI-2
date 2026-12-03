import CompanyCard from "./CompanyCard";

function TopCompanies() {
  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-14">

          <h2 className="text-5xl font-bold">
            Top Companies
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            Find jobs from the world's leading companies.
          </p>

        </div>

        <div className="grid grid-cols-4 gap-10">

          <CompanyCard />
          <CompanyCard />
          <CompanyCard />
          <CompanyCard />
          <CompanyCard />
          <CompanyCard />
          <CompanyCard />
          <CompanyCard />

        </div>

      </div>

    </section>
  );
}

export default TopCompanies;