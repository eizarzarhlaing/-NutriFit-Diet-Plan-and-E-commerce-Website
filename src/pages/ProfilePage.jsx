import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile } from "../redux/appSlice";

const ProfilePage = () => {
  const user = useSelector((state) => state.app.user);
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("foods");
  const [editMode, setEditMode] = useState(false);
  const [previewImage, setPreviewImage] = useState(user?.image || "");
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    department: user?.department || "",
    jobTitle: user?.jobTitle || "",
    location: user?.location || "",
    age: user?.age || "",
    weight: user?.weight || "",
    height: user?.height || "",
    diet: user?.diet || "",
    exercise: user?.exercise || "",
  });

  if (!user)
    return <p className="text-center py-5">Please login to view your profile.</p>;

  // ✅ Profile image change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Image = event.target.result;
      setPreviewImage(base64Image);

      // update redux
      dispatch(updateProfile({ userId: user.id, updates: { image: base64Image } }));

      // update db.json
      try {
        await fetch(`http://localhost:3000/users/${user.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: base64Image }),
        });
      } catch (error) {
        console.error("Failed to upload image:", error);
      }
    };
    reader.readAsDataURL(file);
  };

  // ✅ Input change
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ✅ Save Profile
  const handleSave = async () => {
    dispatch(updateProfile({ userId: user.id, updates: formData }));

    try {
      await fetch(`http://localhost:3000/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    } catch (error) {
      console.error("Failed to save profile:", error);
    }

    setEditMode(false);
  };

  // ✅ BMI
  const getBmiCategory = (bmi) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal weight";
    if (bmi < 30) return "Overweight";
    return "Obese";
  };

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Welcome, {user.name}!</h2>
        <button
          className={`btn ${editMode ? "btn-secondary" : "btn-primary"}`}
          onClick={() => setEditMode((prev) => !prev)}
        >
          {editMode ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {/* Profile Card */}
      <div className="card shadow p-4 mb-4">
        {/* ✅ Profile Image Section */}
        <div className="text-center mb-4 position-relative d-inline-block">
          <img
            src={previewImage || "../src/assets/images/defaultProfile.jpg"}
            alt={user.name}
            className="rounded-circle border shadow-sm profile-img"
            style={{
              width: "120px",
              height: "120px",
              objectFit: "cover",
              transition: "0.3s",
            }}
          />
          {editMode && (
            <>
              <label
                htmlFor="profileImage"
                className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle d-flex justify-content-center align-items-center shadow edit-btn"
                style={{
                  width: "36px",
                  height: "36px",
                  cursor: "pointer",
                  transform: "translate(25%, 25%)",
                }}
                title="Change Profile Image"
              >
                <i className="fas fa-camera"></i>
              </label>
              <input
                type="file"
                id="profileImage"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageChange}
              />
            </>
          )}
        </div>

        {/* Profile Info */}
        {editMode ? (
          <div className="row">
            {Object.entries(formData).map(([key, value]) => (
              <div className="col-md-6 mb-2" key={key}>
                <input
                  type={["age", "weight", "height"].includes(key) ? "number" : "text"}
                  className="form-control"
                  name={key}
                  value={value}
                  onChange={handleChange}
                  placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                />
              </div>
            ))}
            <div className="col-12 mt-3">
              <button className="btn btn-success" onClick={handleSave}>
                Save Profile
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Weight:</strong> {user.weight} kg</p>
            <p><strong>Height:</strong> {user.height} cm</p>
            <p><strong>BMI:</strong> {user.bmi} ({getBmiCategory(user.bmi)})</p>
            <p><strong>Diet Preference:</strong> {user.diet}</p>
            <p><strong>Exercise Frequency:</strong> {user.exercise}</p>
          </div>
        )}
      </div>

      {/* Selected Diet Plan */}
      {user.selectedPlan && (
        <div className="card shadow p-4">
          <h5>Selected Diet Plan: {user.selectedPlan.name}</h5>
          <p>{user.selectedPlan.description}</p>
          <p><strong>Calories:</strong> {user.selectedPlan.calories}</p>

          {/* Tabs */}
          <ul className="nav nav-tabs mb-3">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "foods" ? "active" : ""}`}
                onClick={() => setActiveTab("foods")}
              >
                Foods
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "exercises" ? "active" : ""}`}
                onClick={() => setActiveTab("exercises")}
              >
                Exercises
              </button>
            </li>
          </ul>

          {/* Foods */}
          {activeTab === "foods" && (
            <div className="row">
              {user.selectedPlan.foods.map((food, idx) => (
                <div key={idx} className="col-md-4 mb-3 text-center">
                  <div className="card h-100 shadow-sm">
                    <img
                      src={food.image}
                      alt={food.name}
                      className="card-img-top"
                      style={{ objectFit: "cover", height: "150px" }}
                    />
                    <div className="card-body">
                      <p className="card-text">{food.name}</p>
                      <p className="text-muted">${food.price?.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Exercises */}
          {activeTab === "exercises" && (
            <div className="row">
              {user.selectedPlan.exercises.map((ex, idx) => (
                <div key={idx} className="col-md-6 mb-3">
                  <div className="card h-100 shadow-sm">
                    <div className="card-body">
                      <h6>{ex.name}</h6>
                      {ex.video && (
                        <div className="ratio ratio-16x9">
                          <iframe src={ex.video} title={ex.name} allowFullScreen></iframe>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Extra CSS (can move to css file) */}
      <style>{`
        .profile-img:hover {
          opacity: 0.9;
          transform: scale(1.05);
        }
        .edit-btn {
          transition: 0.3s;
        }
        .edit-btn:hover {
          background-color: #0a58ca !important;
        }
      `}</style>
    </div>
  );
};

export default ProfilePage;
