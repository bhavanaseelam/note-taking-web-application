import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/api/register", { email, password });
      navigate("/login");
    } catch (error) {
      console.error("There was an error registering the user!", error);
      if (error.response && error.response.data) {
        setError(error.response.data.detail);
      } else {
        setError("An unknown error occurred");
      }
    }
  };
  
  // Add this in your JSX
  

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
      {error && <p style={{color: 'red'}}>{error}</p>}
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">Register</button>
      </form>
      <p>Already have an account? <Link to="/login">Login here</Link></p>
    </div>
  );
};

export default Register;