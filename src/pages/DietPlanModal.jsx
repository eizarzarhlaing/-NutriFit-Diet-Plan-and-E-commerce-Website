import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, updateProfile } from "../redux/appSlice";

const DietPlanModal = ({ plan, onClose }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.app.user);
  const [activeTab, setActiveTab] = useState("foods");
  const isAuthenticated = useSelector((state) => state.app.isAuthenticated);

  if (!plan) return null; // safe guard

  const handleAddToCart = (item, type) => {
    if (!isAuthenticated) {
      alert("Please login to add items to cart");
      return;
    }
    dispatch(addToCart({ ...item, type })); // type = "food"
    alert(`${item.name} added to cart`);
  };


  const handleAddToPlan = async () => {
    if (!user) return;
    try {
      // Update Redux store
      dispatch(updateProfile({ selectedPlan: plan }));

      // Update db.json (mock API)
      await fetch(`http://localhost:3000/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ selectedPlan: plan }),
      });
      alert("Plan added successfully!");
      onClose();
    } catch (error) {
      console.error("Error updating plan:", error);
      alert("Failed to add plan.");
    }
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{plan.name}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            <p>{plan.description}</p>
            <p>
              <strong>Calories:</strong> {plan.calories}
            </p>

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
                {plan.foods.map((food, idx) => (
                  <div key={idx} className="col-md-4 mb-3 text-center">
                    <div className="card h-100 shadow-sm">
                      <img
                        src={food.image} // use local image from db.json
                        alt={food.name}
                        className="card-img-top"
                        style={{ objectFit: "cover", height: "150px" }}
                      />
                      <div className="card-body">
                        <p className="card-text">{food.name}</p>
                        <button
                          className="btn btn-success w-100"
                          onClick={() => handleAddToCart(food, "food")}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}



            {/* Exercises */}
            {activeTab === "exercises" && (
              <div className="row">
                {plan.exercises.map((ex, idx) => (
                  <div key={idx} className="col-md-6 mb-3">
                    <div className="card h-100 shadow-sm">
                      <div className="card-body">
                        <h6 className="mb-3">{ex.name}</h6>
                        <div className="ratio ratio-16x9">
                          <iframe
                            src={ex.video}
                            title={ex.name}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}


            {/* Recommended Schedule */}
            <div className="mt-4">
              <h6>Recommended Schedule</h6>
              <ul>
                <li>
                  <strong>Morning:</strong> Breakfast + Morning exercise
                </li>
                <li>
                  <strong>Lunch:</strong> Lunch + Optional walk
                </li>
                <li>
                  <strong>Dinner:</strong> Dinner + Light stretching
                </li>
              </ul>
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-success" onClick={handleAddToPlan}>
              Add to My Plan
            </button>
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietPlanModal;
