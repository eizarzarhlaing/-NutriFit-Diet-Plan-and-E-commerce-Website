import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateCartQuantity } from "../redux/appSlice";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const cart = useSelector((state) => state.app.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Calculate total considering quantity
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleQuantityChange = (id, amount) => {
    dispatch(updateCartQuantity({ id, amount }));
  };

  return (
    <section className="container mb-5">
      <h2 className="text-center section-title">Your Shopping Cart</h2>
      {cart.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-shopping-cart fa-3x mb-3 text-muted"></i>
          <h4>Your cart is empty</h4>
          <p>Browse our products and add items to your cart</p>
          <button
            className="btn btn-primary mt-2"
            onClick={() => navigate("/products")}
          >
            <i className="fas fa-store me-2"></i>Browse Products
          </button>
        </div>
      ) : (
        <div className="row">
          <div className="col-md-8">
            {cart.map((item) => (
              <div key={item.id} className="card mb-3">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "80px",
                          height: "80px",
                          objectFit: "cover",
                          borderRadius: "5px",
                        }}
                      />
                      <div className="ms-3">
                        <h5 className="mb-1">{item.name}</h5>
                        <p className="text-muted mb-1">
                          ${item.price.toFixed(2)}
                        </p>

                        {/* Quantity Controls */}
                        <div className="d-flex align-items-center gap-2">
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => handleQuantityChange(item.id, -1)}
                            disabled={item.quantity <= 1}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => handleQuantityChange(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5>Order Summary</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping:</span>
                  <span>$5.99</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Tax:</span>
                  <span>${(total * 0.08).toFixed(2)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <strong>Total:</strong>
                  <strong>${(total + 5.99 + total * 0.08).toFixed(2)}</strong>
                </div>
                <button
                  className="btn btn-primary w-100"
                  onClick={() => navigate("/checkout")}
                >
                  <i className="fas fa-check-circle me-2"></i>Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CartPage;
