import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity, deleteItem } from "../redux/slices/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const { cartItems, originalPriceTotal, finalPriceTotal, discountTotal } = useSelector(s => s.cart);

  return (
    <div className="container py-5">
      <h3>Your Cart ({cartItems.length})</h3>
      <div className="row">
        <div className="col-md-8">
          {cartItems.length === 0 && <div className="p-4 bg-dark text-muted">Your cart is empty.</div>}
          {cartItems.map(item => (
            <div key={item.id} className="card mb-3 dark-card">
              <div className="card-body d-flex align-items-center">
                <img src={item.images?.[0] || item.heroImage} alt={item.title} style={{ width: 100, height: 80, objectFit: "contain" }} />
                <div className="ms-3 flex-grow-1">
                  <div className="fw-bold">{item.title}</div>
                  <div className="text-muted">₹{item.finalPrice.toLocaleString()}</div>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <button className="btn btn-outline-secondary" onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
                  <div className="px-3">{item.quantity}</div>
                  <button className="btn btn-outline-secondary" onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
                  <button className="btn btn-link text-danger" onClick={() => dispatch(deleteItem(item.id))}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="col-md-4">
          <div className="card dark-card p-3">
            <h5>Order Summary</h5>
            <div className="d-flex justify-content-between"><div>Original Price</div><div>₹{originalPriceTotal.toLocaleString()}</div></div>
            <div className="d-flex justify-content-between text-success"><div>Discount</div><div>₹{discountTotal.toLocaleString()}</div></div>
            <div className="d-flex justify-content-between"><div>Delivery</div><div>Free</div></div>
            <hr />
            <div className="d-flex justify-content-between fw-bold"><div>Total</div><div>₹{finalPriceTotal.toLocaleString()}</div></div>
            <button className="btn red-accent-btn w-100 mt-3">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}
