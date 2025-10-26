import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementQuantity, decrementQuantity, deleteItem } from "../../redux/slices/cartSlice";
import { Link } from "react-router-dom";

export default function CartDrawer({ close }) {
  const dispatch = useDispatch();
  const { cartItems, originalPriceTotal, finalPriceTotal, discountTotal } = useSelector(s => s.cart);

  return (
    <div>
      {cartItems.length === 0 ? (
        <div>No items in cart</div>
      ) : (
        <>
          <div>
            {cartItems.map(item => (
              <div key={item.id} className="cart-item d-flex align-items-center py-2">
                <img src={item.images?.[0] || item.heroImage} alt={item.title} style={{ width: 70, height: 70, objectFit: "contain" }} />
                <div className="ms-3 flex-grow-1">
                  <Link to={`/product-details/${item.id}`} onClick={close}><strong>{item.title}</strong></Link>
                  <div className="text-muted">₹{item.finalPrice.toLocaleString()}</div>
                </div>
                <div className="d-flex flex-column align-items-end">
                  <div className="qty-control btn-group">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
                    <div className="qty px-2">{item.quantity}</div>
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
                  </div>
                  <button className="btn btn-link text-danger small" onClick={() => dispatch(deleteItem(item.id))}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <hr />
          <div className="order-summary">
            <div className="d-flex justify-content-between">
              <div>Original Price</div>
              <div>₹{originalPriceTotal.toLocaleString()}</div>
            </div>
            <div className="d-flex justify-content-between text-success">
              <div>Discount</div>
              <div>₹{discountTotal.toLocaleString()}</div>
            </div>
            <div className="d-flex justify-content-between">
              <div>Delivery</div>
              <div>Free</div>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold">
              <div>Total Price</div>
              <div>₹{finalPriceTotal.toLocaleString()}</div>
            </div>

            <div className="mt-3">
              <button className="btn red-accent-btn w-100">Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
