import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles.css";
import logo from "../assets/squadsync.png";
import React, { useState } from "react";
import { showSuccessToast } from "../utils/toastNotification";


function Register() {

  const navigate = useNavigate();

  const [step, setStep] = useState(1); // Step 1: Fill details, Step 2: Verify OTP
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Step 1: Request OTP after filling all details
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    // Validation
    if (!fullName.trim()) {
      setError("Please enter your full name");
      setLoading(false);
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email");
      setLoading(false);
      return;
    }

    // Phone is now optional
    // if (!phone.trim()) {
    //   setError("Please enter your phone number");
    //   setLoading(false);
    //   return;
    // }

    if (!password) {
      setError("Please enter a password");
      setLoading(false);
      return;
    }

    if (!confirmPassword) {
      setError("Please confirm your password");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

    // Request OTP
    try {
      console.log("=== OTP REQUEST DEBUG ===");
      console.log("Email:", email);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/request-otp/",
        { email: email },
        { timeout: 15000 }
      );

      console.log("OTP Response Success:", response.data);

      if (response.data.success) {
        setMessage("OTP sent successfully to your email!");
        setStep(2); // Move to OTP verification step
        setError("");
      } else {
        setError(response.data.message || "Failed to send OTP. Please try again.");
      }
    } catch (err) {
      console.error("=== OTP REQUEST ERROR ===");
      console.error("Status:", err.response?.status);
      console.error("Response Data:", err.response?.data);
      console.error("Error Message:", err.message);
      
      const errorMsg = err.response?.data?.message || err.message || "Failed to send OTP. Please try again.";
      console.error("Final Error Message:", errorMsg);
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP and create account
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    if (!otp.trim()) {
      setError("Please enter the OTP");
      setLoading(false);
      return;
    }

    if (otp.length !== 6) {
      setError("OTP must be 6 digits");
      setLoading(false);
      return;
    }

    try {
      console.log("Verifying OTP for email:", email);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/verify-otp/",
        {
          email: email,
          otp: otp,
          username: fullName,
          password: password
        },
        { timeout: 15000 }
      );

      if (response.data.success) {
        showSuccessToast("✓ Registration successful! Your email has been verified.");
        localStorage.setItem("user", response.data.username);
        navigate("/create-profile");
      } else {
        setError(response.data.message || "OTP verification failed. Please try again.");
      }
    } catch (err) {
      console.error("OTP Verification Error:", err);
      const errorMsg = err.response?.data?.message || err.message || "OTP verification failed. Please try again.";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">

        <img src={logo} alt="SquadSync logo" className="auth-logo" />
        <h1 className="brand-title">SquadSync</h1>
        <h2 className="login-title">REGISTER</h2>

        {/* Step 1: Fill All Details */}
        {step === 1 && (
          <form onSubmit={handleRegister}>
            <h3 style={{ textAlign: 'center', marginBottom: '10px', fontSize: '14px', color: '#888' }}>
              Step 1 of 2: Enter Your Details
            </h3>

            <input
              type="text"
              className="login-input"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={loading}
              required
            />

            <input
              type="email"
              className="login-input"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />

            <input
              type="password"
              className="login-input"
              placeholder="Password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
            />

            <input
              type="password"
              className="login-input"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
              required
            />

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? "Sending OTP..." : "SEND OTP & CONTINUE"}
            </button>
          </form>
        )}

        {/* Step 2: Verify OTP */}
        {step === 2 && (
          <form onSubmit={handleVerifyOTP}>
            <h3 style={{ textAlign: 'center', marginBottom: '10px', fontSize: '14px', color: '#888' }}>
              Step 2 of 2: Verify Email Address
            </h3>

            <p style={{ textAlign: 'center', fontSize: '13px', color: '#666', marginBottom: '15px' }}>
              We sent a 6-digit code to<br /><strong>{email}</strong>
            </p>

            <input
              type="text"
              className="login-input"
              placeholder="Enter 6-Digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength="6"
              disabled={loading}
              required
              autoFocus
            />

            <div style={{ fontSize: '12px', color: '#888', marginBottom: '15px', textAlign: 'center' }}>
              <p>✓ Name: {fullName}</p>
              <p>✓ Email: {email}</p>
            </div>

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? "Verifying..." : "VERIFY & CREATE ACCOUNT"}
            </button>

            <button
              type="button"
              className="login-button"
              onClick={() => {
                setStep(1);
                setOtp("");
                setError("");
                setMessage("");
              }}
              style={{ backgroundColor: "#666", marginTop: "10px" }}
              disabled={loading}
            >
              ← Back to Edit Details
            </button>
          </form>
        )}

        {/* Error Message */}
        {error && (
          <p className="error-text" style={{ color: '#ff4444', marginTop: '15px', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '5px' }}>
            ⚠️ {error}
          </p>
        )}

        {/* Success Message */}
        {message && (
          <p style={{ color: '#4CAF50', marginTop: '15px', padding: '10px', backgroundColor: '#e8f5e9', borderRadius: '5px' }}>
            ✓ {message}
          </p>
        )}

        <p className="register-text" style={{ marginTop: '20px' }}>
          Already have an account?{" "}
          <span onClick={() => navigate("/login")} style={{ cursor: 'pointer', color: '#007bff', fontWeight: 'bold' }}>
            Login here
          </span>
        </p>

      </div>
    </div>
  );
}

export default Register;