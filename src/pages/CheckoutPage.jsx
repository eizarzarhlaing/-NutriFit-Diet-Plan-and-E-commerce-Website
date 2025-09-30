import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/appSlice";
import { Modal, Button } from "react-bootstrap";

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.app.cart);

  const [step, setStep] = useState(1); // 1=Preview,2=Info,3=Confirm
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [countdown, setCountdown] = useState(5);

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const shippingFee = 5.99;
  const tax = total * 0.08;
  const grandTotal = total + shippingFee + tax;

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const goNextStep = () => {
    if (step === 2) {
      if (!customer.name || !customer.phone || !customer.address) {
        alert("Please fill in all required fields!");
        return;
      }
    }
    setStep(step + 1);
  };

  const goPrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const placeOrder = () => {
    setIsPlacingOrder(true);

    // simulate delivery delay
    setTimeout(() => {
      dispatch(clearCart());
      setShowModal(true);
      setIsPlacingOrder(false);
    }, 3000);
  };

 useEffect(() => {
    if (!showModal) return;

    const interval = setInterval(() => {
        setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
}, [showModal]);

useEffect(() => {
    if (countdown === 0 && showModal) {
        setShowModal(false);
        navigate("/");
    }
}, [countdown, showModal, navigate]);

  return (
    <section className="container py-5">
      <h2 className="text-center mb-4">Checkout</h2>

      {/* Step Navigation */}
      <div className="mb-4 text-center">
        <span className={`me-3 ${step === 1 ? "fw-bold" : ""}`}>1. Preview</span>
        <span className={`me-3 ${step === 2 ? "fw-bold" : ""}`}>2. Info</span>
        <span className={`${step === 3 ? "fw-bold" : ""}`}>3. Confirm</span>
      </div>

      {step === 1 && (
        <div className="card shadow-sm p-4 mb-4">
          <h5 className="mb-3">Order Preview</h5>
          <ul className="list-group mb-3">
            {cart.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between"
              >
                {item.name} x1
                <span>${item.price.toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="d-flex justify-content-between mb-2">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span>Shipping</span>
            <span>${shippingFee.toFixed(2)}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <hr />
          <div className="d-flex justify-content-between mb-3">
            <strong>Total</strong>
            <strong>${grandTotal.toFixed(2)}</strong>
          </div>
          <button className="btn btn-primary" onClick={goNextStep}>
            Continue
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="card shadow-sm p-4 mb-4">
          <h5 className="mb-3">Customer Information</h5>
          <input
            type="text"
            name="name"
            value={customer.name}
            onChange={handleChange}
            className="form-control mb-3"
            placeholder="Full Name"
          />
          <input
            type="tel"
            name="phone"
            value={customer.phone}
            onChange={handleChange}
            className="form-control mb-3"
            placeholder="Phone Number"
          />
          <textarea
            name="address"
            value={customer.address}
            onChange={handleChange}
            className="form-control mb-3"
            placeholder="Address"
            rows={3}
          />
          <input
            type="text"
            className="form-control mb-2"
            value="Cash on Delivery"
            disabled
          />
          <small className="text-muted mb-3 d-block">
            You will pay upon delivery.
          </small>
          <div className="d-flex justify-content-between">
            <button className="btn btn-secondary" onClick={goPrevStep}>
              Back
            </button>
            <button className="btn btn-primary" onClick={goNextStep}>
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="card shadow-sm p-4 mb-4">
          <h5 className="mb-3">Confirm Order</h5>
          <p className="mb-2">
            <strong>Name:</strong> {customer.name}
          </p>
          <p className="mb-2">
            <strong>Phone:</strong> {customer.phone}
          </p>
          <p className="mb-2">
            <strong>Address:</strong> {customer.address}
          </p>
          <p className="mb-2">
            <strong>Total:</strong> ${grandTotal.toFixed(2)}
          </p>
          <button
            className="btn btn-success w-100"
            onClick={placeOrder}
            disabled={isPlacingOrder}
          >
            {isPlacingOrder ? "Processing..." : "Place Order"}
          </button>
          <button className="btn btn-secondary w-100 mt-2" onClick={goPrevStep}>
            Back
          </button>
        </div>
      )}

      {/* Confirmation Modal */}
      <Modal show={showModal} onHide={() => {}} backdrop="static" keyboard={false} centered>
        <Modal.Header>
          <Modal.Title>Order Confirmation</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          <i className="fas fa-check-circle text-success fa-3x mb-3"></i>
          <p>Your order has been placed successfully!</p>
          <p>Redirecting to Home in {countdown} second{countdown > 1 ? "s" : ""}...</p>
          <div className="progress mx-auto" style={{ height: "10px", maxWidth: "300px" }}>
            <div
              className="progress-bar progress-bar-striped progress-bar-animated bg-success"
              role="progressbar"
              style={{ width: `${((5 - countdown) / 5) * 100}%` }}
              aria-valuenow={5 - countdown}
              aria-valuemin="0"
              aria-valuemax="5"
            ></div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" disabled>
            Please wait...
          </Button>
        </Modal.Footer>
      </Modal>
    </section>
  );
};

export default CheckoutPage;
