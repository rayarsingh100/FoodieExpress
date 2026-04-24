import { Link } from "react-router-dom";
import { useCart } from "../context/cartContext";

export default function CartSummary() {
  const { cart, totalAmount, selectedRestaurant, removeFromCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-box">
        <h3>Your Cart</h3>
        <p>No items added yet.</p>
      </div>
    );
  }

  return (
    <div className="cart-box sticky-cart">
      <h3>Your Cart</h3>
      <p className="muted">
        {selectedRestaurant?.name} - {selectedRestaurant?.location}
      </p>

      {cart.map((item) => (
        <div key={item.name} className="cart-line">
          <div>
            <span>
              {item.name} x {item.quantity}
            </span>
            <br />
            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.name)}
            >
              Remove
            </button>
          </div>
          <strong>₹{item.price * item.quantity}</strong>
        </div>
      ))}

      <div className="cart-total">
        <span>Total</span>
        <strong>₹{totalAmount}</strong>
      </div>

      <Link to="/checkout" className="primary-btn full-btn">
        Proceed to Checkout
      </Link>
    </div>
  );
}