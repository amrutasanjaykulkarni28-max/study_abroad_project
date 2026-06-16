import React, { useState } from "react";

function App() {
  const universities = [
    {
      id: 1,
      name: "University of Toronto",
      country: "Canada",
      flag: "🇨🇦",
      description: "Top ranked university offering multiple international programs.",
      about:
        "The University of Toronto is one of the world's top research universities.",
      programs: "700+ Programs",
      duration: "4 Years",
      language: "English",
    },
    {
      id: 2,
      name: "University of Melbourne",
      country: "Australia",
      flag: "🇦🇺",
      description: "Popular destination for international students.",
      about:
        "The University of Melbourne is one of Australia's leading universities.",
      programs: "400+ Programs",
      duration: "3 Years",
      language: "English",
    },
    {
      id: 3,
      name: "TU Munich",
      country: "Germany",
      flag: "🇩🇪",
      description: "Germany's leading technical university.",
      about:
        "TUM is known for excellence in engineering and technology.",
      programs: "300+ Programs",
      duration: "3 Years",
      language: "English / German",
    },
    {
      id: 4,
      name: "NUS Singapore",
      country: "Singapore",
      flag: "🇸🇬",
      description: "Asia's leading global university.",
      about:
        "National University of Singapore is one of Asia's best institutions.",
      programs: "250+ Programs",
      duration: "4 Years",
      language: "English",
    },
    {
      id: 5,
      name: "ETH Zurich",
      country: "Switzerland",
      flag: "🇨🇭",
      description: "World-renowned science and technology institution.",
      about:
        "ETH Zurich consistently ranks among the world's best universities.",
      programs: "150+ Programs",
      duration: "3 Years",
      language: "English / German",
    },
    {
      id: 6,
      name: "University of Oxford",
      country: "United Kingdom",
      flag: "🇬🇧",
      description: "One of the oldest universities in the world.",
      about:
        "Oxford is globally recognized for academic excellence and research.",
      programs: "350+ Programs",
      duration: "3-4 Years",
      language: "English",
    },
  ];

  const [selectedUni, setSelectedUni] = useState(null);
  const [search, setSearch] = useState("");

  const filteredUniversities = universities.filter((uni) =>
    uni.name.toLowerCase().includes(search.toLowerCase())
  );

  // Detail Screen
  if (selectedUni) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f4f7fa",
          padding: "20px",
        }}
      >
        <button
          onClick={() => setSelectedUni(null)}
          style={{
            padding: "10px 15px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          ← Back
        </button>

        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "25px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h1>
            {selectedUni.flag} {selectedUni.name}
          </h1>

          <p>
            <strong>Country:</strong> {selectedUni.country}
          </p>

          <p>{selectedUni.about}</p>

          <hr />

          <p>
            <strong>Programs:</strong> {selectedUni.programs}
          </p>

          <p>
            <strong>Duration:</strong> {selectedUni.duration}
          </p>

          <p>
            <strong>Language:</strong> {selectedUni.language}
          </p>

          <button
            onClick={() =>
              alert(`Application started for ${selectedUni.name}`)
            }
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#0f6e56",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              marginTop: "20px",
            }}
          >
            Apply Now
          </button>
        </div>
      </div>
    );
  }

  // Home Screen
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f7fa",
      }}
    >
      <div
        style={{
          backgroundColor: "#0f6e56",
          color: "white",
          textAlign: "center",
          padding: "25px",
        }}
      >
        <h1>Study Abroad Programs</h1>
        <p>Explore universities worldwide</p>
      </div>

      <input
        type="text"
        placeholder="Search university..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          display: "block",
          width: "300px",
          margin: "20px auto",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        {filteredUniversities.map((uni) => (
          <div
            key={uni.id}
            onClick={() => setSelectedUni(uni)}
            style={{
              backgroundColor: "white",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "12px",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h2>
              {uni.flag} {uni.name}
            </h2>

            <p>{uni.country}</p>

            <p>{uni.description}</p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedUni(uni);
              }}
              style={{
                backgroundColor: "#0f6e56",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;