import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchDietPlans } from "../redux/appSlice";
import DietPlanModal from "./DietPlanModal";

const DietPlansPage = () => {
  const dispatch = useDispatch();
  const plans = useSelector((state) => state.app.dietPlans) || [];
  const user = useSelector((state) => state.app.user);
  const isAuthenticated = useSelector((state) => state.app.isAuthenticated);

  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchDietPlans());
    }
  }, [dispatch, isAuthenticated]);

  // Function to assign a score based on BMI match
  const getPlanScore = (plan) => {
    if (!user) return 0;
    if (user.bmi < 18.5) {
      if (plan.type === "weight-gain") return 3;
      if (plan.type === "maintenance") return 2;
      return 1;
    }
    if (user.bmi < 25) {
      if (plan.type === "maintenance") return 3;
      if (plan.type === "weight-gain") return 2;
      if (plan.type === "weight-loss") return 1;
    }
    if (user.bmi < 30) {
      if (plan.type === "weight-loss") return 3;
      if (plan.type === "maintenance") return 2;
      return 1;
    }
    if (user.bmi >= 30) {
      if (plan.type === "low-calorie") return 3;
      if (plan.type === "weight-loss") return 2;
      return 1;
    }
    return 0;
  };

  // Only show top 3 recommended plans for logged-in users
  const filteredPlans = isAuthenticated && user
    ? plans
        .map((plan) => ({ ...plan, score: getPlanScore(plan) }))
        .sort((a, b) => b.score - a.score) // higher score first
        .slice(0, 3)
    : [];

  const handleSelectPlan = (plan) => {
    if (!isAuthenticated) {
      alert("Please login to view plan details");
      return;
    }
    setSelectedPlan(plan);
  };

  return (
    <section className="container mb-5">
      <h2 className="text-center mb-4">Recommended Diet Plans</h2>

      {isAuthenticated ? (
        <div className="row">
          {filteredPlans.length > 0 ? (
            filteredPlans.map((plan) => (
              <div key={plan.id} className="col-md-4 mb-4">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">{plan.name}</h5>
                    <p className="card-text">{plan.description}</p>
                    <p>
                      <strong>Calories:</strong> {plan.calories}
                    </p>
                    <button
                      className="btn btn-primary w-100"
                      onClick={() => handleSelectPlan(plan)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No recommended diet plans available</p>
          )}
        </div>
      ) : (
        <p className="text-center text-warning">
          Please login to see your recommended diet plans.
        </p>
      )}

      {selectedPlan && (
        <DietPlanModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
      )}
    </section>
  );
};

export default DietPlansPage;
