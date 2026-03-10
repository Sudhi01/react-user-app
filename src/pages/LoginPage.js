import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    if (!phone) {
      setError("Phone number is required");
      return;
    }

    // Example validation
    const regex = /^\+254\d{9}$/;

    if (regex.test(phone)) {
      localStorage.setItem("loggedIn", "true");
      navigate("/main");
    } else {
      setError("Phone must start with +254 and contain 9 digits after it");
    }
  };

  return (
    <div className="login-box">
      <h2>User Login</h2>

      <input
        type="text"
        placeholder="+254712345678"
        value={phone}
        onChange={(e) => {
          setPhone(e.target.value);
          setError("");
        }}
      />

      <button onClick={handleLogin}>
        Login
      </button>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default LoginPage;