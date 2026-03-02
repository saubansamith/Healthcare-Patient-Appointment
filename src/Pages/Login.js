// src/pages/Login.js
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { PatientContext } from "../Context/PatientContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");
  const { setPatient } = useContext(PatientContext);
  const navigate = useNavigate();

  const validateForm = () => {
    let newErrors = {};
    if (!email) {
      newErrors.email = "Email is required";
    } else if (!email.includes("@")) {
      newErrors.email = "Please enter a valid email";
    }
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getNameFromEmail = (emailStr) => {
    const localPart = emailStr.split("@")[0];
    return localPart
      .split(/[._-]/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const handleLogin = () => {
    setLoginError("");
    if (validateForm()) {
      if (email === "patient@test.com" && password === "123456") {
        const displayName = getNameFromEmail(email);
        setPatient({ name: displayName, email });
        navigate("/dashboard");
      } else {
        setLoginError("Invalid email or password. Try: patient@test.com / 123456");
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="login-card">
      <h2>Patient Login</h2>
      {/* <p className="login-subtitle">
        Demo Credentials: patient@test.com / 123456
      </p> */}

      {loginError && (
        <div className="login-error">
          ⚠️ {loginError}
        </div>
      )}

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setLoginError("");
          }}
          onKeyPress={handleKeyPress}
        />
        {errors.email && <p className="field-error">❌ {errors.email}</p>}
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setLoginError("");
          }}
          onKeyPress={handleKeyPress}
        />
        {errors.password && <p className="field-error">❌ {errors.password}</p>}
      </div>

      <button className="btn-primary btn-primary-full" onClick={handleLogin}>
        Login
      </button>

      <div className="credentials-box">
        <strong>Test Credentials:</strong>
        <p> Email: <code>patient@test.com</code></p>
        <p> Password: <code>123456</code></p>
      </div>
    </div>
  );
}

export default Login;