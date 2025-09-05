import React from "react";
import { useSelector } from "react-redux";
import "./checkout.css";

const Checkout = () => {
  const cart = useSelector((state) => state.cart);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">🛒 Checkout</h2>

      <div className="checkout-content">
        {/* Cart Items */}
        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.thumbnail} alt={item.title} className="cart-img" />
                <div className="cart-info">
                  <h4 className="cart-title">{item.title}</h4>
                  <p className="cart-price">${item.price}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary */}
        <div className="summary-box">
          <h3>Order Summary</h3>
          <p className="summary-line">
            Items: <span>{cart.length}</span>
          </p>
          <p className="summary-line">
            Total: <span>${total}</span>
          </p>
          <button className="checkout-btn" disabled={cart.length === 0}>
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
