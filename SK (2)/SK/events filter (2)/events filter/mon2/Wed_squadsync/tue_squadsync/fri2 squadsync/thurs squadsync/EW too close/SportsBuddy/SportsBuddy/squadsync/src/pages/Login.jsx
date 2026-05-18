import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import logo from "../assets/squadsync.png";
import React, { useState } from "react";
import { showSuccessToast } from "../utils/toastNotification";


function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    try {

      // 🔹 LOGIN REQUEST
      const response = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        {
          username: username,
          password: password
        }
      );

      if (!response.data.success) {
        setError(response.data.message);
        return;
      }

      // 🔹 SAVE USER
      localStorage.setItem("user", response.data.username);

      // 🔹 CHECK IF PROFILE EXISTS
      const checkProfile = await axios.get(
        `http://127.0.0.1:8000/api/check-profile/${response.data.username}/`
      );

      showSuccessToast("Login Successful!");

      if (checkProfile.data.hasProfile) {

        // ✅ Profile exists
        navigate("/profile");

      } else {

        // ✅ Profile not created yet
        navigate("/create-profile");

      }

    } catch (err) {

      console.error(err);
      setError("Server error. Please try again.");

    }

  };

  return (
    <div className="login-wrapper">

      <div className="login-card">

        <img src={logo} alt="SquadSync logo" className="auth-logo" />
        <h1 className="brand-title">SquadSync</h1>
        <h2 className="login-title">LOG-IN</h2>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            className="login-input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            className="login-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="login-button">
            GET STARTED
          </button>

        </form>

        {error && <p className="error-text">{error}</p>}

        <p className="register-text">
          Not a member?{" "}
          <span onClick={() => navigate("/register")}>Register</span>
        </p>

      </div>

    </div>
  );
}

export default Login;