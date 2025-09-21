import React, { useState, useRef, useEffect } from "react";

export default function Search() {
  const stations = [
    "New Delhi - NDLS",
    "Kolkata Howrah Junction - HWH",
    "Mumbai Kalyan Junction - KYN",
    "Chennai Central - MAS",
    "Hyderabad Secunderabad - SC",
    "Bangalore City Junction - SBC",
    "Pune Junction - PUNE",
    "Pune Junction - PUNE",
    "Pune Junction - PUNE",
    "Pune Junction - PUNE",
    "Pune Junction - PUNE",
  ];

  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchBoxRef = useRef(null);

  // Handle filtering
  useEffect(() => {
    if (query.trim() === "") {
      setFiltered([]);
    } else {
      setFiltered(
        stations.filter((st) =>
          st.toLowerCase().includes(query.toLowerCase())
        )
      );
    }
  }, [query]);

  // Handle click outside to close
  useEffect(() => {
    function handleClickOutside(e) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="search-box" ref={searchBoxRef}>
      <input
        type="text"
        placeholder="Search city or station..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setShowSuggestions(true)}
        className="border p-2 w-64 rounded"
      />

      {showSuggestions && filtered.length > 0 && (
        <ul className="suggestions border border-gray-300 mt-1 bg-white rounded shadow-md max-h-40 overflow-y-auto">
          {filtered.map((st, idx) => (
            <li
              key={idx}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                setQuery(st);
                setShowSuggestions(false);
              }}
            >
              {st}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
