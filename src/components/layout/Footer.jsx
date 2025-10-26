import React from "react";

export default function Footer() {
  return (
    <footer className="footer bg-dark text-light py-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>Tech-Shop</h5>
            <p className="small">Subscribe to our Email alerts to receive early discount offers, and new products info.</p>
            <div className="d-flex">
              <input className="form-control me-2" placeholder="Email Address*" />
              <button className="btn red-accent-btn">Subscribe</button>
            </div>
          </div>
          <div className="col-md-2">
            <h6>Help</h6>
            <ul className="list-unstyled small">
              <li>FAQs</li>
              <li>Track Order</li>
              <li>Cancel Order</li>
            </ul>
          </div>
          <div className="col-md-2">
            <h6>Policies</h6>
            <ul className="list-unstyled small">
              <li>Return Policy</li>
              <li>Security</li>
              <li>Sitemap</li>
            </ul>
          </div>
          <div className="col-md-2">
            <h6>Company</h6>
            <ul className="list-unstyled small">
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Careers</li>
            </ul>
          </div>
          <div className="col-md-2 text-end">
            <h6>Follow</h6>
            <div className="d-flex flex-column align-items-end">
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="text-light mb-1">Facebook</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-light mb-1">Twitter</a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="text-light mb-1">Instagram</a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="text-light">LinkedIn</a>
            </div>
          </div>
        </div>

        <hr className="my-4" />

        <div className="d-flex justify-content-between small">
          <div>2025 | All Rights Reserved ©.</div>
          <div>Socials: Facebook · Twitter · Instagram · LinkedIn</div>
        </div>

      </div>
    </footer>
  );
}
