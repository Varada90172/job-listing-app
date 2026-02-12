import { useState } from "react";
import jobs from "./data/jobs";
import JobCard from "./components/JobCard";

function App() {
  const [typeFilter, setTypeFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");

  const filteredJobs = jobs
    .filter((job) => {
      const matchesType =
        typeFilter === "All" || job.type === typeFilter;

      const matchesLocation =
        locationFilter === "All" || job.location === locationFilter;

      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesType && matchesLocation && matchesSearch;
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
        backgroundColor: "#f5f7fa",
        minHeight: "100vh"
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>Job Board 🚀</h1>

      {/* 🔹 Filters Section */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "20px"
        }}
      >
        <input
          type="text"
          placeholder="Search job title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px",
            flex: "1",
            minWidth: "200px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        >
          <option value="All">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Internship">Internship</option>
        </select>

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        >
          <option value="All">All Locations</option>
          <option value="Remote">Remote</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Hyderabad">Hyderabad</option>
        </select>
      </div>

      <h3 style={{ marginBottom: "15px" }}>Available Jobs:</h3>

      {filteredJobs.length > 0 ? (
        filteredJobs.map((job) => (
          <JobCard key={job.id} job={job} searchTerm={searchTerm} />
        ))
      ) : (
        <p style={{ marginTop: "10px", color: "#777" }}>
          No jobs found.
        </p>
      )}
    </div>
  );
}

export default App;
