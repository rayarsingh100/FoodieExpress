import { useCart } from "../context/cartContext";

export default function DishCard({ restaurant, item }) {
  const { cart, addToCart, increaseQty, decreaseQty, removeFromCart } = useCart();

  const existing = cart.find((x) => x.name === item.name);

  return (
    <div className="card dish-card">
      <div>
        <h4>{item.name}</h4>
        <p className="dish-type">{item.type}</p>
        <p className="price">₹{item.price}</p>
      </div>

      {!existing ? (
        <button className="primary-btn" onClick={() => addToCart(restaurant, item)}>
          Add
        </button>
      ) : (
        <div>
          <div className="qty-box">
            <button onClick={() => decreaseQty(item.name)}>-</button>
            <span>{existing.quantity}</span>
            <button onClick={() => increaseQty(item.name)}>+</button>
          </div>

          <button
            className="remove-btn"
            onClick={() => removeFromCart(item.name)}
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}