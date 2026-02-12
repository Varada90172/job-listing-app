function JobCard({ job, searchTerm }) {
  const highlightText = (text) => {
    if (!searchTerm) return text;

    const regex = new RegExp(`(${searchTerm})`, "gi");
    return text.split(regex).map((part, index) =>
      part.toLowerCase() === searchTerm.toLowerCase() ? (
        <span
          key={index}
          style={{
            backgroundColor: "#fff59d",
            padding: "2px 4px",
            borderRadius: "3px"
          }}
        >
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div
      style={{
        border: "1px solid #e0e0e0",
        padding: "15px",
        marginBottom: "15px",
        borderRadius: "8px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
        backgroundColor: "#ffffff",
        transition: "transform 0.2s ease"
      }}
    >
      <h4 style={{ marginBottom: "8px" }}>
        {highlightText(job.title)}
      </h4>

      <p style={{ margin: "4px 0", color: "#555" }}>
        📍 Location: {job.location}
      </p>

      <p style={{ margin: "4px 0", color: "#555" }}>
        💼 Type: {job.type}
      </p>
    </div>
  );
}

export default JobCard;
