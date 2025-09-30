import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { Link } from "react-router-dom";
import { updateSearchQuery, changePage, logout } from "../redux/appSlice";

const Header = () => {
    const dispatch = useDispatch();
    const { isAuthenticated, user, cart, currentPage, searchQuery, products } = useSelector(
        (state) => state.app
    );
    const [showSearchResults, setShowSearchResults] = useState(false);

    const handleSearchChange = (e) => {
        dispatch(updateSearchQuery(e.target.value));
        setShowSearchResults(e.target.value.length > 0);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        dispatch(changePage("products"));
        setShowSearchResults(false);
    };

    const filteredProducts = products.filter(
        (product) =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const navigateTo = (page) => {
        dispatch(changePage(page));
    };
 const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    return (
        <nav className="navbar navbar-expand-lg navbar-dark sticky-top">
            <div className="container">
                <Link
                    className="navbar-brand d-flex align-items-center"
                    to="/home"
                    onClick={() => navigateTo("home")}
                >
                    <i className="fas fa-heartbeat me-2"></i>
                    <span>
                        Nutri<span className="text-warning">Fit</span>
                    </span>
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link
                                className={`nav-link ${
                                    currentPage === "home" ? "active" : ""
                                }`}
                                to="/home"
                                onClick={() => navigateTo("home")}
                            >
                                Home
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className={`nav-link ${
                                    currentPage === "diet-plans" ? "active" : ""
                                }`}
                                to="/diet-plans"
                                onClick={() => navigateTo("diet-plans")}
                            >
                                Diet Plans
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className={`nav-link ${
                                    currentPage === "products" ? "active" : ""
                                }`}
                                to="/products"
                                onClick={() => navigateTo("products")}
                            >
                                Products
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className={`nav-link ${
                                    currentPage === "about" ? "active" : ""
                                }`}
                                to="/about"
                                onClick={() => navigateTo("about")}
                            >
                                About
                            </Link>
                        </li>
                        {isAuthenticated && (
                            <li className="nav-item">
                                <Link
                                    className={`nav-link ${
                                        currentPage === "profile" ? "active" : ""
                                    }`}
                                    to="/profile"
                                    onClick={() => navigateTo("profile")}
                                >
                                    Profile
                                </Link>
                            </li>
                        )}
                    </ul>
                    <div className="d-flex align-items-center">
                        <form
                            className="d-flex me-3 position-relative"
                            onSubmit={handleSearchSubmit}
                        >
                            <input
                                className="form-control me-2"
                                type="search"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={handleSearchChange}
                                onBlur={() =>
                                    setTimeout(() => setShowSearchResults(false), 200)
                                }
                            />
                            {showSearchResults && (
                                <div className="search-results">
                                    {filteredProducts.length > 0 ? (
                                        filteredProducts.map((product) => (
                                            <div
                                                key={product.id}
                                                className="search-item"
                                                onClick={() => {
                                                    dispatch(changePage("products"));
                                                    setShowSearchResults(false);
                                                }}
                                            >
                                                {product.name} - ${product.price}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="search-item text-muted">
                                            No products found
                                        </div>
                                    )}
                                </div>
                            )}
                        </form>
                        <Link
                            to="/cart"
                            className="btn btn-outline-light me-2 cart-icon"
                            onClick={() => navigateTo("cart")}
                        >
                            <i className="fas fa-shopping-cart"></i>
                            {totalQuantity > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {totalQuantity}
              </span>
            )}
                        </Link>
                        {isAuthenticated ? (
                            <div className="dropdown">
                                <button
                                    className="btn btn-light dropdown-toggle d-flex align-items-center"
                                    type="button"
                                    data-bs-toggle="dropdown"
                                >
                                    <i className="fas fa-user-circle me-2"></i>{" "}
                                    {user?.name}
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <Link
                                            className="dropdown-item"
                                            to="/profile"
                                            onClick={() => navigateTo("profile")}
                                        >
                                            <i className="fas fa-user me-2"></i>Profile
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            className="dropdown-item"
                                            to="/diet-plans"
                                            onClick={() => navigateTo("diet-plans")}
                                        >
                                            <i className="fas fa-clipboard-list me-2"></i>
                                            My Plans
                                        </Link>
                                    </li>
                                    <li>
                                        <hr className="dropdown-divider" />
                                    </li>
                                    <li>
                                        <button
                                            className="dropdown-item"
                                            onClick={() => dispatch(logout())}
                                        >
                                            <i className="fas fa-sign-out-alt me-2"></i>
                                            Logout
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="btn btn-light"
                                onClick={() => navigateTo("login")}
                            >
                                <i className="fas fa-sign-in-alt me-1"></i> Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;
