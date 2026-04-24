import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/cartContext";

export default function Navbar() {
  const { cart } = useCart();
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">
          FoodieExpress
        </Link>

        <div className="nav-links">
          <Link className={location.pathname === "/" ? "active" : ""} to="/">
            Home
          </Link>
          <Link
            className={location.pathname === "/checkout" ? "active" : ""}
            to="/checkout"
          >
            Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </Link>
          <Link
            className={location.pathname === "/track-order" ? "active" : ""}
            to="/track-order"
          >
            Track Order
          </Link>
          <Link
            className={location.pathname === "/dashboard" ? "active" : ""}
            to="/dashboard"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}