
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    cartTotal,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const shipping = cartTotal >= 500 ? 0 : 15;
  const total = cartTotal + shipping;

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">
            <svg
              width="55"
              height="55"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M5 8h14l1 13H4L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
          </div>

          <h1>Your Bag is Empty</h1>
          <p>Discover timeless pieces and find something you love.</p>

          <Link to="/products" className="continue-shopping-btn">
            CONTINUE SHOPPING
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <section className="cart-header">
        <span>YOUR SELECTION</span>
        <h1>Shopping Bag</h1>
        <p>{cartItems.length} different product(s) in your bag</p>
      </section>

      <section className="cart-container">
        <div className="cart-items-section">
          <div className="cart-section-heading">
            <h2>Your Items</h2>
            <Link to="/products">Continue Shopping</Link>
          </div>

          {cartItems.map((item) => (
            <div
              className="cart-item"
              key={`${item.id}-${item.size}`}
            >
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="cart-item-details">
                <div>
                  <span className="cart-item-category">
                    {item.category}
                  </span>

                  <h3>{item.name}</h3>
                  <p>Color: {item.color}</p>
                  <p>Size: {item.size}</p>
                  <strong>${item.price}</strong>
                </div>

                <div className="cart-item-actions">
                  <div className="cart-quantity">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity === 1}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-item"
                    onClick={() =>
                      removeFromCart(item.id, item.size)
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>
              {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
            </span>
          </div>

          <div className="summary-divider" />

          <div className="summary-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>

          <p className="shipping-note">
            {shipping === 0
              ? "You qualify for free shipping."
              : `Spend $${(500 - cartTotal).toFixed(2)} more for free shipping.`}
          </p>

          <Link to="/checkout" className="checkout-btn">
            PROCEED TO CHECKOUT
          </Link>

          <Link to="/products" className="continue-link">
            Continue Shopping
          </Link>
        </aside>
      </section>
    </main>
  );
}

export default Cart;
