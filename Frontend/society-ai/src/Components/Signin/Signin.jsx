import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signin = () => {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, password } = loginData;

    if (!email || !password) {
      alert("Please enter email and password!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address!");
      return;
    }

  

    try {

      const res = await axios.post(
        "http://localhost:3000/user/login",
        {
          email,
          password
        }
      );
      localStorage.setItem("userId", res.data.user.id);

      alert(res.data.message);

      navigate("/home");

    } catch (error) {

      console.log(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server error");
      }

    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#43cea2,#185a9d)",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ width: "400px", borderRadius: "15px" }}
      >
        <div className="text-center mb-4">
          <h2>🏢 Society Portal</h2>
          <p className="text-muted">Resident Login</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn btn-success w-100" type="submit">
            Login
          </button>

          <p className="text-center mt-3 text-muted">
            New resident? <a href="/">Register</a>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Signin;