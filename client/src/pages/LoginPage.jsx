import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { loginUser } from "../services/authService";
import { setSession } from "../utils/auth";
import { getErrorMessage } from "../utils/error";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await loginUser(formData);
      setSession(response.data);
      setMessage({ type: "success", text: response.message });
      navigate(location.state?.from?.pathname || "/dashboard");
    } catch (error) {
      setMessage({
        type: "error",
        text: getErrorMessage(error, "Login failed")
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-layout">
      <section className="panel auth-panel">
        <h1>Welcome back</h1>
        <p>Login to view and manage tasks.</p>

        {message.text ? <div className={`alert alert-${message.type}`}>{message.text}</div> : null}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="switch-link">
          Need an account? <Link to="/register">Register</Link>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
