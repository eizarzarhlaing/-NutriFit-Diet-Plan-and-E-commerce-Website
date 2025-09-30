import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchTestimonials } from "../redux/testimonialSlice";

const TestimonialCarousel = () => {
  const dispatch = useDispatch();
  const { items: testimonials, status, error } = useSelector(
    (state) => state.testimonials
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTestimonials());
    }
  }, [status, dispatch]);

  return (
    <section className="testimonial-carousel bg-light py-5">
      <div className="container">
        <h2 className="text-center section-title">Success Stories</h2>

        {status === "loading" && <p className="text-center">Loading...</p>}
        {status === "failed" && <p className="text-center text-danger">{error}</p>}

        {status === "succeeded" && testimonials.length > 0 && (
          <div
            id="testimonialCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                >
                  <div className="testimonial-card">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="testimonial-img"
                    />
                    <h5 className="mb-1">{testimonial.name}</h5>
                    <p className="text-muted mb-3">{testimonial.role}</p>
                    <p className="fst-italic">"{testimonial.content}"</p>
                    <div className="text-warning">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#testimonialCarousel"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#testimonialCarousel"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        )}

        {status === "succeeded" && testimonials.length === 0 && (
          <p className="text-center">No testimonials available.</p>
        )}
      </div>
    </section>
  );
};

export default TestimonialCarousel;
