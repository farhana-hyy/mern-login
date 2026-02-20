import React, { useState } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

  const searchUser = async () => {
    const res = await axios.get(
      `http://localhost:5000/search?q=${query}`
    );
    setUsers(res.data);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Search Users (Atlas)</h2>

      <input
        type="text"
        placeholder="Enter name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={searchUser}>Search</button>

      <ul>
        {users.map((user) => (
          <li key={user._id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;