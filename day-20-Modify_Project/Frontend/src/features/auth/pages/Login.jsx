import React, { useState } from "react";
import "../style/login.scss";
import FormGroup from "../components/FormGroup";
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router";

const Login = () => {
  const { loading, handleLogin } = useAuth();
  const navigate = useNavigate()

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    await handleLogin ({email, password})
    navigate("/")
  }

  return (
    <main className="login-page">
      <form onSubmit={handleSubmit}>
        <h1>Login</h1>

        <FormGroup
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label="email"
          type="email"
          placeholder="Enter your email"
        />

        <FormGroup
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          label="password"
          type="password"
          placeholder="Enter your password"
        />

        <button type="submit">Login</button>

        <p className="auth-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </main>
  );
};

export default Login;
