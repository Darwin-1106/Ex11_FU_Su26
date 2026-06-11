import { useState } from "react";

function Ex3() {
  const [search, setSearch] = useState("");

  const items = ["React", "NodeJs", "MongoDB", "Express", "Angular", "VueJs"];

  const filtered = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div>
        <label>Search: </label>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <ul style={{ listStyle: "none", textAlign: "center" }}>
        {filtered.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Ex3;
