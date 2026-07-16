import React, { useState } from "react";
import FormGroup from "../components/FormGroup";
import "../style/register.scss";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate()

  const {loading, handleRegister} = useAuth()

  async function handleSubmit(e) {
    e.preventDefault()

    await handleRegister({username, password, email})
    navigate("/")
  }

  return (
    <main className="register-page">
      <form onSubmit={handleSubmit}>
        <h1>Create Account</h1>

        <FormGroup
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          label="username"
          placeholder="Enter your username"
        />

        <FormGroup
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          label="email"
          placeholder="Enter your email"
        />

        <FormGroup
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          label="password"
          placeholder="Enter your password"
        />

        <button type="submit">Register</button>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </main>
  );
};

export default Register;
