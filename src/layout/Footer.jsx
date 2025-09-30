import React from "react";
import { useDispatch } from "react-redux";
import { changePage } from "../redux/appSlice";

const Footer = () => {
  const dispatch = useDispatch();

  const navigateTo = (page) => {
    dispatch(changePage(page));
  };

  return (
    <footer className="text-center">
      <div className="container">
        <div className="row text-md-start">
          <div className="col-md-4 mb-4">
            <h5 className="d-flex align-items-center justify-content-center justify-content-md-start">
              <i className="fas fa-heartbeat me-2"></i>
              Nutri<span className="text-warning">Fit</span>
            </h5>
            <p>Your partner in health and fitness journey</p>
          </div>
          <div className="col-md-4 mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled footer-links">
              <li><a href="#" onClick={() => navigateTo("home")}>Home</a></li>
              <li><a href="#" onClick={() => navigateTo("diet-plans")}>Diet Plans</a></li>
              <li><a href="#" onClick={() => navigateTo("products")}>Products</a></li>
              <li><a href="#" onClick={() => navigateTo("about")}>About Us</a></li>
            </ul>
          </div>
          <div className="col-md-4 mb-4">
            <h5>Contact Us</h5>
            <address className="mb-2">
              <i className="fas fa-envelope me-2"></i> info@nutrifit.com<br />
              <i className="fas fa-phone me-2"></i> +1 (555) 123-4567
            </address>
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
        <hr className="my-4" />
        <p>&copy; {new Date().getFullYear()} NutriFit. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
