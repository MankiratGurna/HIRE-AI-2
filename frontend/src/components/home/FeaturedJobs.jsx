import JobCard from "../jobs/JobCard";

function FeaturedJobs({ jobTitle }) {
  const jobs = [
    {
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore",
      type: "Full Time",
      salary: "₹12 LPA",
      description: "Looking for a React developer with Tailwind CSS experience.",
      skill1: "React",
      skill2: "Tailwind",
      skill3: "JavaScript",
    },

    {
      title: "Backend Developer",
      company: "Microsoft",
      location: "Hyderabad",
      type: "Full Time",
      salary: "₹18 LPA",
      description: "Node.js developer required with Express and MongoDB.",
      skill1: "Node.js",
      skill2: "Express",
      skill3: "MongoDB",
    },

    {
      title: "UI/UX Designer",
      company: "Adobe",
      location: "Pune",
      type: "Remote",
      salary: "₹10 LPA",
      description: "Creative designer with Figma experience.",
      skill1: "Figma",
      skill2: "UI Design",
      skill3: "UX Research",
    },

    {
      title: "Java Developer",
      company: "TCS",
      location: "Noida",
      type: "Full Time",
      salary: "₹8 LPA",
      description: "Java Developer with Spring Boot knowledge.",
      skill1: "Java",
      skill2: "Spring Boot",
      skill3: "MySQL",
    },

    {
      title: "Python Developer",
      company: "Infosys",
      location: "Chandigarh",
      type: "Hybrid",
      salary: "₹9 LPA",
      description: "Python Developer with Django experience.",
      skill1: "Python",
      skill2: "Django",
      skill3: "PostgreSQL",
    },

    {
      title: "MERN Stack Developer",
      company: "Amazon",
      location: "Delhi",
      type: "Remote",
      salary: "₹20 LPA",
      description: "Looking for a MERN Stack Developer.",
      skill1: "React",
      skill2: "Node.js",
      skill3: "MongoDB",
    },
  ];

  // Filter jobs according to search
  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(jobTitle.toLowerCase())
  );

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-gray-800">
            Featured Jobs
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            Explore the latest opportunities from top companies.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-8">

          {filteredJobs.map((job, index) => (
            <JobCard
              key={index}
              title={job.title}
              company={job.company}
              location={job.location}
              type={job.type}
              salary={job.salary}
              description={job.description}
              skill1={job.skill1}
              skill2={job.skill2}
              skill3={job.skill3}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturedJobs;