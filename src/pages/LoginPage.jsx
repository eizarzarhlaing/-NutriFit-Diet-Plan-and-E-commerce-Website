import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, registerUser } from "../redux/appSlice";
import { useNavigate } from "react-router-dom";

const AuthPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, isAuthenticated } = useSelector((state) => state.app);

  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    weight: "",
    height: "",
    diet: "balanced",
    exercise: "none",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleForm = () => {
    setIsRegister(!isRegister);
    setFormData({
      name: "",
      age: "",
      weight: "",
      height: "",
      diet: "balanced",
      exercise: "none",
      email: "",
      password: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isRegister) {
      if (formData.password.length < 8) {
        alert("Password must be at least 8 characters long");
        return;
      }
      dispatch(registerUser(formData)).then((res) => {
        if (res.meta.requestStatus === "fulfilled") navigate("/profile");
      });
    } else {
      dispatch(
        loginUser({ email: formData.email, password: formData.password })
      ).then((res) => {
        if (res.meta.requestStatus === "fulfilled") navigate("/profile");
      });
    }
  };

  if (isAuthenticated) {
    return <p className="text-center mt-5">You are already logged in.</p>;
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <div className="card shadow p-4">
        <h3 className="text-center mb-4">{isRegister ? "Register" : "Login"}</h3>
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <div className="mb-3">
                <label>Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="row mb-3">
                <div className="col">
                  <label>Age</label>
                  <input
                    type="number"
                    className="form-control"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col">
                  <label>Weight (kg)</label>
                  <input
                    type="number"
                    className="form-control"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col">
                  <label>Height (cm)</label>
                  <input
                    type="number"
                    className="form-control"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label>Diet Preference</label>
                <select
                  className="form-select"
                  name="diet"
                  value={formData.diet}
                  onChange={handleChange}
                >
                  <option value="balanced">Balanced</option>
                  <option value="high-protein">High Protein</option>
                  <option value="low-carb">Low Carb</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="vegan">Vegan</option>
                </select>
              </div>

              <div className="mb-3">
                <label>Exercise Frequency</label>
                <select
                  className="form-select"
                  name="exercise"
                  value={formData.exercise}
                  onChange={handleChange}
                >
                  <option value="none">None</option>
                  <option value="1-2/week">1-2 times/week</option>
                  <option value="3-4/week">3-4 times/week</option>
                  <option value="5+/week">5+ times/week</option>
                </select>
              </div>
            </>
          )}

          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3 position-relative">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <span
              style={{
                position: "absolute",
                right: "10px",
                top: "35px",
                cursor: "pointer",
                color: "blue",
              }}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          {error && <p className="text-danger">{error}</p>}

          <button type="submit" className="btn btn-primary w-100 mb-2">
            {isRegister ? "Register" : "Login"}
          </button>

          <div className="text-center">
            {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
            <span
              className="text-primary"
              style={{ cursor: "pointer" }}
              onClick={toggleForm}
            >
              {isRegister ? "Login" : "Register"}
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
