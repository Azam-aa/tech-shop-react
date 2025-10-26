import React from "react";

export default function Advantages() {
  const items = [
    { title: "Express Delivery", text: "Ships in 24 Hours", icon: "🚚" },
    { title: "Brand Warranty", text: "100% Original products", icon: "🛡️" },
    { title: "Exciting Deals", text: "On all prepaid orders", icon: "🎁" },
    { title: "Secure Payments", text: "SSL / Secure certificate", icon: "🔒" },
  ];

  return (
    <div className="container py-5">
      <div className="row text-center">
        {items.map((i, idx) => (
          <div className="col-6 col-md-3 mb-3" key={idx}>
            <div className="adv-icon fs-1">{i.icon}</div>
            <div className="fw-bold mt-2">{i.title}</div>
            <div className="text-muted small">{i.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
