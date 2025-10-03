import { useState, useEffect, memo } from "react";

function SearchBar({ onChange, placeholder = "Search users..." }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const id = setTimeout(() => onChange(value), 250);
    return () => clearTimeout(id);
  }, [value, onChange]);

  return (
    <input
      aria-label="Search users"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={placeholder}
      className="search-input"
    />
  );
}

export default memo(SearchBar);
