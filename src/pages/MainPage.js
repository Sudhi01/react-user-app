import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchUsers } from "../services/api";
import SearchBar from "../components/SearchBar";

function MainPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");

    if (!loggedIn) {
      navigate("/");
      return;
    }

    fetchUsers()
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch users");
        setLoading(false);
      });
  }, [navigate]);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p style={{ textAlign: "center" }}>Loading users...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div className="container">
      <h2>User List</h2>

      <SearchBar search={search} setSearch={setSearch} />

      {filteredUsers.map((user) => (
        <div
          key={user.id}
          className="user-card"
          onClick={() => navigate(`/detail/${user.id}`)}
          style={{ cursor: "pointer" }}
        >
          {user.name}
        </div>
      ))}
    </div>
  );
}

export default MainPage;