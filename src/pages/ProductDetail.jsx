import React, { useState } from "react";
import { useParams } from "react-router-dom";
import productsData from "../assets/data/productsData";
import reviewsData from "../assets/data/reviewsData";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import ProductCard from "../components/ui/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const product = productsData.find(p => p.id === Number(id));
  const dispatch = useDispatch();

  if (!product) {
    return <div className="container py-5">Product not found</div>;
  }

  // Main image state (thumbnail click changes this)
  const defaultImage = (product.images && product.images[0]) || product.heroImage || "/images/products/fallback.png";
  const [mainImage, setMainImage] = useState(defaultImage);

  const related = productsData.filter(p => p.category === product.category && p.id !== product.id).slice(0,4);

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-6">
          <div className="product-gallery">
            <img src={mainImage} alt={product.title} className="img-fluid product-detail-image" onError={(e)=> e.target.src="/images/products/fallback.png"} />
            <div className="d-flex gap-2 mt-3 thumbnails">
              {(product.images || [product.heroImage || defaultImage]).map((im, i) => (
                <img
                  key={i}
                  src={im}
                  alt={`${product.title} ${i}`}
                  style={{ width: 70, height: 70, objectFit: "contain", cursor: "pointer", border: mainImage === im ? "2px solid #d61b16" : "2px solid transparent", borderRadius:6 }}
                  onClick={() => setMainImage(im)}
                  onError={(e) => e.target.src = "/images/products/fallback.png"}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <h4>{product.title}</h4>
          <div className="text-muted">{product.info}</div>
          <div className="my-3">
            <span className="fs-4 fw-bold">₹{product.finalPrice.toLocaleString()}</span>
            <span className="ms-3 text-muted text-decoration-line-through">₹{product.originalPrice?.toLocaleString()}</span>
            <div className="mt-2 text-success">You save: ₹{(product.originalPrice - product.finalPrice).toLocaleString()}</div>
          </div>

          <div className="my-3">
            <button
              className="btn red-accent-btn"
              onClick={() => dispatch(addToCart({
                id: product.id,
                title: product.title,
                finalPrice: product.finalPrice,
                originalPrice: product.originalPrice,
                images: product.images || [product.heroImage],
                quantity: 1,
              }))}
            >
              Add to cart
            </button>
          </div>

          <hr />

          <div>
            <ul className="nav nav-tabs mb-3">
              <li className="nav-item">
                <a className="nav-link active" data-bs-toggle="tab" href="#specs">Specifications</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" data-bs-toggle="tab" href="#overview">Overview</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" data-bs-toggle="tab" href="#reviews">Reviews</a>
              </li>
            </ul>

            <div className="tab-content">
              <div id="specs" className="tab-pane fade show active p-3">
                <div className="specs-black p-3 ">
                  <table className="table table-borderless text-white mb-0">
                    <tbody>
                      <tr><td className="text-muted ">Brand</td><td>{product.brand}</td></tr>
                      <tr><td className="text-muted">Model</td><td>{product.title}</td></tr>
                      <tr><td className="text-muted">Generic Name</td><td>Headphones</td></tr>
                      <tr><td className="text-muted">Headphone Type</td><td>{product.type}</td></tr>
                      <tr><td className="text-muted">Connectivity</td><td>{product.connectivity}</td></tr>
                      <tr><td className="text-muted">Microphone</td><td>Yes</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div id="overview" className="tab-pane fade p-3">
                <p>{product.title} — {product.info}</p>
              </div>

              <div id="reviews" className="tab-pane fade p-3">
                {reviewsData.map(r => (
                  <div key={r.id} className="mb-3">
                    <div className="fw-bold">{r.name} <span className="text-muted small">({r.date})</span></div>
                    <div className="small text-muted">{"★".repeat(r.rateCount)}</div>
                    <div>{r.review}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      <section className="my-5">
        <h5>Related Products</h5>
        <div className="d-flex gap-3 overflow-auto py-2">
          {related.map(r => <div key={r.id} style={{minWidth:220}}><ProductCard product={r} /></div>)}
        </div>
      </section>
    </div>
  );
}
