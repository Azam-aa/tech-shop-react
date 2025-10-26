import React, { useEffect, useRef, useState } from "react";
import productsData from "../../assets/data/productsData";
import ProductCard from "../ui/ProductCard";
import { useNavigate } from "react-router-dom";

/**
 * Custom multi-card carousel:
 * - shows `visibleCount` cards at once,
 * - auto-advances by 1 card every `intervalMs`.
 */
export default function FeaturedProducts() {
  const featured = productsData.filter(p => p.tag === "featured-product");
  const navigate = useNavigate();

  // Ensure we have at least 5 cards to display; if fewer, duplicate items to fill
  const visibleCount = 5;
  const items = featured.length >= visibleCount ? featured : [...featured, ...featured].slice(0, Math.max(visibleCount, featured.length));

  // duplicates at end to allow seamless scroll
  const extended = [...items, ...items.slice(0, visibleCount)];

  const [index, setIndex] = useState(0); // index of left-most visible card (0..items.length-1)
  const trackRef = useRef(null);
  const intervalMs = 1600; // faster auto-slide

  // auto-slide timer
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(i => (i + 1) % items.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [items.length]);

  // perform transform whenever index changes
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = track.querySelector(".fp-card")?.clientWidth || 260;
    const gap = 16; // must match CSS gap
    const shift = (cardWidth + gap) * index;
    track.style.transform = `translateX(-${shift}px)`;
  }, [index]);

  // dots count equals items.length (distinct positions)
  const dotsCount = items.length;

  return (
    <section className="container my-5">
      <h3 className="text-center mb-4">Featured Products</h3>

      <div className="featured-carousel-wrapper">
        <div className="featured-carousel-viewport">
          <div className="featured-carousel-track" ref={trackRef}>
            {extended.map((p, idx) => {
              // unique key using product id + idx to allow duplicates
              return (
                <div
                  key={`${p.id}-${idx}`}
                  className="fp-card"
                  onClick={() => navigate(`/product-details/${p.id}`)}
                  role="button"
                  tabIndex={0}
                >
                  <ProductCard product={p} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="d-flex justify-content-center mt-3 featured-dots">
          {Array.from({ length: dotsCount }).map((_, dIdx) => (
            <button
              key={dIdx}
              className={`dot-btn ${index === dIdx ? "active" : ""}`}
              onClick={(e) => { e.stopPropagation(); setIndex(dIdx); }}
              aria-label={`Go to slide ${dIdx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
