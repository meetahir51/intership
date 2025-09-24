import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleBlur = (field) => {
    let newErrors = {};

    if (field === "email" && !email.trim()) {
      newErrors.email = "Email must not be empty.";
    }

    if (field === "password" && !password.trim()) {
      newErrors.password = "Password must not be empty.";
    }

    setErrors((prev) => ({ ...prev, ...newErrors }));
  };

  const handleChange = (field, value) => {
    if (field === "email") {
      setEmail(value);

      setErrors((prev) => {
        let updatedErrors = { ...prev };

        if (!value.trim()) {
          updatedErrors.email = "Email must not be empty.";
        } else {
          delete updatedErrors.email;
        }

        return updatedErrors;
      });
    }

    if (field === "password") {
      setPassword(value);

      setErrors((prev) => {
        let updatedErrors = { ...prev };

        if (!value.trim()) {
          updatedErrors.password = "Password must not be empty.";
        } else if (value.trim().length < 6) {
          updatedErrors.password = "Password must be at least 6 characters.";
        } else {
          delete updatedErrors.password;
        }

        return updatedErrors;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!email.trim()) newErrors.email = "Email must not be empty.";

    if (!password.trim()) {
      newErrors.password = "Password must not be empty.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      localStorage.setItem("loginData", JSON.stringify({ email, password }));
      console.log("Form submitted:", { email, password });
      navigate("/");
    }
  };

  return (
    <div className="h">
      <div className="login-bg-dark">
        <div className="login-dark">
          <h1>LOGIN</h1>
          <p className="para">Welcome back !!</p>

          <form onSubmit={handleSubmit}>
            <div>
              <label>Email Address:</label>
              <input
                type="email"
                placeholder="john@doe.com"
                value={email}
                onChange={(e) => handleChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                className={errors.email ? "invalid-input" : ""}
              />
              {errors.email && <p className="error">{errors.email}</p>}
            </div>

            <div>
              <label>Password:</label>
              <input
                type="password"
                placeholder="your password"
                value={password}
                onChange={(e) => handleChange("password", e.target.value)}
                onBlur={() => handleBlur("password")}
                className={errors.password ? "invalid-input" : ""}
              />
              {errors.password && <p className="error">{errors.password}</p>}
            </div>

            <div className="text-center">
              <button type="submit" className="btn-redd">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
