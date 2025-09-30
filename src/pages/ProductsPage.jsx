import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchProducts } from "../redux/appSlice"; 
import { useNavigate } from "react-router-dom";

const ProductsPage = () => {
  const { products, searchQuery, user } = useSelector((state) => state.app);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const dietPlanFoods = user?.selectedPlan?.foods || [];

  const handleAddToCart = (product) => {
    if (!user) {
      showToast("You must log in before buying a product.", "danger");
      navigate("/login");
      return;
    }
    dispatch(addToCart(product));
    showToast(`${product.name} added to cart!`, "success");
  };

  const showToast = (message, type) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  return (
    <section className="container mb-5 position-relative">
      <h2 className="text-center section-title">Our Products</h2>

      {/* Floating Toasts */}
      <div style={{
        position: "fixed",
        top: "1rem",
        right: "1rem",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
      }}>
        {toasts.map((t) => (
          <div key={t.id} style={{
            minWidth: "250px",
            padding: "12px 20px",
            borderRadius: "12px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            color: "#fff",
            fontWeight: 500,
            backgroundColor: t.type === "success" ? "#28a745" : "#dc3545",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            transform: "translateX(100%)",
            animation: "slideIn 0.5s forwards, fadeOut 0.5s 2.5s forwards",
          }}>
            <span>{t.message}</span>
            <button
              style={{
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "1.2rem",
                cursor: "pointer"
              }}
              onClick={() => setToasts((prev) => prev.filter(tt => tt.id !== t.id))}
            >
              &times;
            </button>
          </div>
        ))}
      </div>

      <style>
        {`
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
          }
        `}
      </style>

      {searchQuery && (
        <p className="text-center">
          Showing results for: <strong>"{searchQuery}"</strong>
        </p>
      )}

      {/* Diet Plan Foods Section */}
      {dietPlanFoods.length > 0 && (
        <>
          <h4 className="mt-4 mb-3">Your Diet Plan's Foods</h4>
          <div className="row mb-4">
            {dietPlanFoods.map((food, idx) => (
              <div key={idx} className="col-md-4 mb-4">
                <div className="card h-100 shadow-sm">
                  <img src={food.image} alt={food.name} className="card-img-top" />
                  <div className="card-body text-center">
                    <h5 className="card-title">{food.name}</h5>
                    <p className="card-text text-muted">${food.price?.toFixed(2)}</p>
                    <button className="btn btn-success w-100" onClick={() => handleAddToCart(food)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* General Products Section */}
      <h4 className="mt-4 mb-3">All Products</h4>
      <div className="row">
        {filteredProducts.map((product) => (
          <div key={product.id} className="col-md-4 mb-4">
            <div className="card product-card h-100 shadow-sm">
              <img src={product.image} className="card-img-top" alt={product.name} />
              <div className="card-body text-center">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text text-muted">${product.price.toFixed(2)}</p>
                <span className="badge bg-primary">{product.category}</span>
              </div>
              <div className="card-footer bg-white">
                <button className="btn btn-primary w-100" onClick={() => handleAddToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductsPage;
