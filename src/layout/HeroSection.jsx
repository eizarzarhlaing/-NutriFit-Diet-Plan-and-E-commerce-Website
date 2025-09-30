import { Link } from "react-router-dom";
import { changePage } from "../redux/appSlice"
import { useDispatch } from "react-redux";
Link
const HeroSection = () => {
    const dispatch = useDispatch();

    const navigateTo = (page) => {
        dispatch(changePage(page));
    };

    return (
        <div className="hero-section text-center">
            <div className="container hero-content">
                <h1 className="display-4 fw-bold mb-4">Transform Your Life with <span className="text-gradient">NutriFit</span></h1>
                <p className="lead mb-4">Personalized diet plans and quality supplements to help you achieve your fitness goals</p>
                <div className="d-flex justify-content-center flex-wrap">
                    <button className="btn btn-accent btn-lg me-2 mb-2">
  <Link to="/login" className="text-white text-decoration-none">
    <i className="fas fa-rocket me-2"></i>Get Started
  </Link>
</button>

<button className="btn btn-outline-light btn-lg mb-2">
  <Link to="/products" className="text-dark text-decoration-none">
    <i className="fas fa-store me-2"></i>Explore Products
  </Link>
</button>
                </div>
            </div>
        </div>
    );
};
export default HeroSection