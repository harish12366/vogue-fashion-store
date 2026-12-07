
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        VOGUE
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Shop</Link>
      </div>

      <Link
        to="/cart"
        className="cart-icon"
        aria-label={`Shopping bag with ${cartCount} items`}
      >
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 8h14l1 13H4L5 8Z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>

        {cartCount > 0 && (
          <span className="cart-count">
            {cartCount}
          </span>
        )}
      </Link>
    </nav>
  );
}

export default Navbar;
