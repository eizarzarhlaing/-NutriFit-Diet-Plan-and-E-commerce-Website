import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { subscribeNewsletter } from "../redux/newsletterSlice";

const NewsletterSection = () => {
  const [email, setEmail] = React.useState("");
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.newsletter);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      dispatch(subscribeNewsletter(email));
      setEmail("");
    }
  };

  return (
    <section className="newsletter-section">
      <div className="container">
        <h2 className="section-title">Stay Updated</h2>
        <p className="lead text-center mb-4">
          Subscribe to our newsletter for the latest updates, tips, and exclusive offers
        </p>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <div className="input-group mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="btn btn-primary" type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </div>
        </form>

        {status === "succeeded" && (
          <p className="text-success text-center">✅ Subscription successful!</p>
        )}
        {status === "failed" && (
          <p className="text-danger text-center">❌ Error: {error}</p>
        )}
      </div>
    </section>
  );
};

export default NewsletterSection;
