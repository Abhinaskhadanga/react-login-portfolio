import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Anyone can log in now — just redirect
    navigate("/portfolio");
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2 className="fade-in">Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="fade-in"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="fade-in"
        />
        <button type="submit" className="fade-in btn-animate">
          Login
        </button>
        <p className="links fade-in">
          <a href="#">Forgot Password?</a>
        </p>
        <p className="links fade-in">
          Don't have an account? <a href="#">Sign up</a>
        </p>
      </form>
    </div>
  );
}

export default Login;





