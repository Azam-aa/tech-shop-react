import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import productsData from "../../assets/data/productsData";
import AuthModal from "../layout/AuthModal";

export default function Navbar() {
  const cartCount = useSelector((s) => s.cart.cartCount);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showAuth, setShowAuth] = useState(false);
  const [theme, setTheme] = useState("dark");

  const navigate = useNavigate();
  const searchRef = useRef();

  // 🔄 Apply theme to <html> tag
  useEffect(() => {
    document.documentElement.className = theme === "light" ? "light-mode" : "";
  }, [theme]);

  // 🔍 Search suggestion logic
  useEffect(() => {
    if (!query) {
      setSuggestions([]);
      return;
    }
    const q = query.trim().toLowerCase();
    const matches = productsData
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.brand && p.brand.toLowerCase().includes(q))
      )
      .slice(0, 6);
    setSuggestions(matches);
  }, [query]);

  const onSuggestionClick = (p) => {
    navigate(`/product-details/${p.id}`);
    setQuery("");
    setSuggestions([]);
  };

  const onSearchSubmit = (e) => {
    e.preventDefault();
    if (!query) return;
    const exact = productsData.find(
      (p) => p.title.toLowerCase() === query.trim().toLowerCase()
    );
    if (exact) {
      navigate(`/product-details/${exact.id}`);
    } else {
      navigate(`/?q=${encodeURIComponent(query.trim())}`);
    }
    setQuery("");
    setSuggestions([]);
  };

  return (
    <>
      <nav className="tech-shop-navbar navbar navbar-dark px-3 d-flex align-items-center justify-content-between">
        <Link to="/" className="navbar-brand fs-4">
          Tech-Shop
        </Link>

        <form
          className="d-flex position-relative flex-fill mx-3"
          onSubmit={onSearchSubmit}
          style={{ maxWidth: 600 }}
        >
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
            className="form-control"
            placeholder="Search products (e.g., 'JBL' or 'JBL Wave 100')"
          />
          <button
            className="btn btn-outline-light ms-2"
            type="submit"
            aria-label="search"
            style={{ fontSize: 18, padding: "6px 10px" }}
          >
            🔍
          </button>

          {searchOpen && suggestions.length > 0 && (
            <div
              className="search-dropdown bg-dark border position-absolute"
              style={{ top: "100%", left: 0, right: 0, zIndex: 1050 }}
            >
              {suggestions.map((s) => (
                <div
                  key={s.id}
                  className="px-3 py-2 search-suggestion d-flex justify-content-between align-items-center"
                  style={{ cursor: "pointer" }}
                  onMouseDown={() => onSuggestionClick(s)}
                >
                  <div>
                    <div className="fw-bold">{s.title}</div>
                    <div className="small text-muted">
                      {s.brand} · ₹{s.finalPrice.toLocaleString()}
                    </div>
                  </div>
                  <div style={{ width: 60 }}>
                    <img
                      src={s.images?.[0] || s.heroImage}
                      alt={s.title}
                      style={{ width: 60, height: 40, objectFit: "contain" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </form>

        <div className="d-flex align-items-center gap-3">
          {/* 🌙 Light/Dark Toggle */}
          <button
            id="theme-toggle"
            className="theme-btn red-accent-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? "🌞" : "🌙"}
          </button>

          <Link
            to="/cart"
            className="text-light position-relative cart-btn"
            aria-label="cart"
            style={{ fontSize: 24 }}
          >
            🛒
            <span className="cart-badge">{cartCount}</span>
          </Link>

          <button
            className="btn btn-link text-light user-btn"
            aria-label="user"
            style={{ fontSize: 24 }}
            onClick={() => setShowAuth(true)}
          >
            👤
          </button>
        </div>
      </nav>

      <AuthModal show={showAuth} onHide={() => setShowAuth(false)} />
    </>
  );
}
