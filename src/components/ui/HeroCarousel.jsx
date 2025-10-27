import React from "react";
import { Carousel } from "react-bootstrap";
import productsData from "../../assets/data/productsData";
import { useNavigate } from "react-router-dom";

export default function HeroCarousel() {
  const heroes = productsData.filter((p) => p.tag === "hero-product");
  const navigate = useNavigate();

  if (heroes.length === 0) return null;

  return (
    <div className="hero-section container">
      <Carousel
        indicators={true}
        controls={false}
        interval={2500} // Auto-slide every 2.5s
        pause="hover"
        fade
      >
        {heroes.map((item) => (
          <Carousel.Item key={item.id}>
            <div className="row align-items-center justify-content-center">
              {/* Text Section */}
              <div className="col-md-6 hero-text text-center text-md-start mb-3 mb-md-0">
                <h5 className="text-muted">{item.brand}</h5>
                <h1 className="hero-title">{item.title}</h1>
                <p className="hero-tagline">{item.tagline}</p>

                <div className="d-flex flex-column flex-md-row align-items-center gap-3 mt-3">
                  <h3 className="m-0 text-light">₹{item.finalPrice.toLocaleString()}</h3>
                  {item.originalPrice && (
                    <span className="old-price text-muted">
                      ₹{item.originalPrice.toLocaleString()}
                    </span>
                  )}
                  <button
                    className="btn red-accent-btn"
                    onClick={() => navigate(`/product-details/${item.id}`)}
                  >
                    Shop Now
                  </button>
                </div>
              </div>

              {/* Image Section */}
              <div className="col-md-6 text-center">
                <img
                  src={item.heroImage}
                  alt={item.title}
                  className="hero-image"
                />
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}
