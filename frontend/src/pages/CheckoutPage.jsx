import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/cartContext";

export default function CheckoutPage() {
  const {
    cart,
    totalAmount,
    selectedRestaurant,
    clearCart,
    setLastOrderId,
  } = useCart();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    pincode: "",
    paymentMethod: "COD",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    if (!selectedRestaurant || cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    setLoading(true);

    try {
      const userRes = await api.post("/user/create", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        addresses: [
          {
            city: form.city,
            pincode: Number(form.pincode),
          },
        ],
      });

      const userId = userRes.data._id;

      const orderRes = await api.post("/order/place", {
        user_id: userId,
        restaurant_id: selectedRestaurant._id,
        items: cart.map((item) => ({
          name: item.name,
          quantity: item.quantity,
        })),
        total: totalAmount,
        paymentMethod: form.paymentMethod,
      });

      const orderId = orderRes.data._id;
      localStorage.setItem("lastOrderId", orderId);
      setLastOrderId(orderId);

      alert(`Order placed successfully! Order ID: ${orderId}`);
      clearCart();
      navigate("/track-order");
    } catch (error) {
      const msg =
        error?.response?.data?.error ||
        "Order failed. If user already exists, use a different email/phone.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <form className="card checkout-form" onSubmit={placeOrder}>
          <h3>Delivery Details</h3>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="pincode"
            placeholder="Pincode"
            value={form.pincode}
            onChange={handleChange}
            required
          />

          <label>Payment Method</label>
          <select
            name="paymentMethod"
            value={form.paymentMethod}
            onChange={handleChange}
          >
            <option value="COD">Cash on Delivery</option>
            <option value="UPI">UPI</option>
            <option value="Card">Credit / Debit Card</option>
            <option value="NetBanking">Net Banking</option>
          </select>

          <button className="primary-btn full-btn" type="submit" disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <div className="card order-summary">
          <h3>Order Summary</h3>

          {selectedRestaurant && (
            <p className="muted">
              {selectedRestaurant.name} - {selectedRestaurant.location}
            </p>
          )}

          {cart.map((item) => (
            <div className="cart-line" key={item.name}>
              <span>
                {item.name} x {item.quantity}
              </span>
              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <hr />
          <div className="cart-total">
            <span>Total Amount</span>
            <strong>₹{totalAmount}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}