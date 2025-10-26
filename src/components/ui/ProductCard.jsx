import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const handleAdd = () => {
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      finalPrice: product.finalPrice,
      originalPrice: product.originalPrice,
      images: product.images || product.heroImage ? product.images || [product.heroImage] : [],
      quantity: 1,
    }));
  };

  return (
    <div className="product-card card dark-card">
      <div className="card-body text-center">
        <Link to={`/product-details/${product.id}`}>
          <img src={product.images?.[0] || product.heroImage} alt={product.title} className="product-thumb" />
        </Link>
        <div className="mt-2 text-muted small">{product.brand}</div>
        <div className="fw-bold">{product.title}</div>
        <div className="price-row mt-2">
          <div className="d-inline-block fw-bold">₹{product.finalPrice.toLocaleString()}</div>
          <div className="text-muted ms-2 text-decoration-line-through">₹{product.originalPrice?.toLocaleString()}</div>
        </div>
        <button className="btn red-accent-btn btn-sm mt-3" onClick={handleAdd}>Add to cart</button>
      </div>
    </div>
  );
}
