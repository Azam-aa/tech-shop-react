import React, { useState } from "react";
import productsData from "../../assets/data/productsData";
import ProductCard from "../ui/ProductCard";

const categories = ["All", "Headphones", "Earbuds", "Earphones", "Neckbands"];

export default function TopProducts() {
  const [active, setActive] = useState("All");

  const filtered = active === "All"
    ? productsData.slice(0, 11)
    : productsData.filter(p => (p.category || "").toLowerCase() === active.toLowerCase());

  return (
    <section className="container my-5">
      <h3 className="text-center mb-4">Top Products</h3>
      <div className="d-flex justify-content-center gap-2 mb-3 flex-wrap">
        {categories.map(cat => (
          <button key={cat} className={`btn ${active===cat ? "btn-danger" : "btn-outline-light"}`} onClick={() => setActive(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div className="row g-3">
        {filtered.map(p => (
          <div className="col-6 col-md-3" key={p.id}>
            <ProductCard product={p} />
          </div>
        ))}

        {active === "All" && (
          <div className="col-6 col-md-3">
            <div className="dark-card p-3 d-flex align-items-center justify-content-center" style={{height:250}}>
              <div className="text-center">
                <h5>View All Products</h5>
                <p className="small text-muted">Click to view full catalog</p>
                <a href="/" className="btn red-accent-btn">View All</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
