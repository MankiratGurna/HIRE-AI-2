import { useState } from "react";

import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import SearchBar from "../components/home/SearchBar";
import FeaturedJobs from "../components/home/FeaturedJobs";
import TopCompanies from "../components/home/TopCompanies";
import Footer from "../components/layout/Footer";

function Home() {
  const [jobTitle, setJobTitle] = useState("");

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Search Bar */}
      <SearchBar
        jobTitle={jobTitle}
        setJobTitle={setJobTitle}
      />

      {/* Featured Jobs */}
      <FeaturedJobs
        jobTitle={jobTitle}
      />

      {/* Top Companies */}
      <TopCompanies />

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Home;