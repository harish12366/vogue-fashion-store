
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  });

  const [error, setError] = useState("");

  const shipping = cartTotal >= 500 ? 0 : 15;
  const total = cartTotal + shipping;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    const selectedPayment = document.querySelector(
      'input[name="payment"]:checked'
    )?.value || "UPI";

    const order = {
      orderId: `VOGUE-${Date.now()}`,
      customer: formData,
      items: cartItems,
      paymentMethod: selectedPayment,
      subtotal: cartTotal,
      shipping,
      total,
      orderDate: new Date().toLocaleDateString(),
    };

    localStorage.setItem("vogue-last-order", JSON.stringify(order));

    clearCart();

    navigate("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <div className="empty-checkout">
          <h1>Your Cart is Empty</h1>
          <p>Add products before proceeding to checkout.</p>
          <Link to="/products">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <section className="checkout-header">
        <span>ALMOST YOURS</span>
        <h1>Checkout</h1>
        <p>Complete your details to place your order.</p>
      </section>

      <section className="checkout-container">
        <form className="checkout-form" onSubmit={handleSubmit}>

          {/* CONTACT INFORMATION */}
          <div className="checkout-form-section">
            <h2>Contact Information</h2>

            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                required
              />
            </div>
          </div>

          {/* DELIVERY ADDRESS */}
          <div className="checkout-form-section">
            <h2>Delivery Address</h2>

            <div className="form-group">
              <label htmlFor="address">Street Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="House number, street name, area"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="postalCode">Postal Code</label>
              <input
                id="postalCode"
                type="text"
                name="postalCode"
                placeholder="6-digit PIN code"
                value={formData.postalCode}
                onChange={handleChange}
                pattern="[0-9]{6}"
                title="Enter a valid 6-digit PIN code"
                required
              />
            </div>
          </div>

          {/* PAYMENT METHOD */}
          <div className="checkout-form-section payment-section">
            <h2>Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="UPI"
                defaultChecked
              />
              <span>UPI</span>
              <small>Google Pay · PhonePe · Paytm</small>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Card"
              />
              <span>Credit / Debit Card</span>
              <small>Visa · Mastercard · RuPay</small>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Net Banking"
              />
              <span>Net Banking</span>
              <small>All major banks supported</small>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="COD"
              />
              <span>Cash on Delivery</span>
              <small>Pay when your order arrives</small>
            </label>
          </div>

          {error && (
            <p className="checkout-error">{error}</p>
          )}

          <button type="submit" className="place-order-btn">
            PLACE ORDER — ${total.toFixed(2)}
          </button>

          <p className="checkout-disclaimer">
            Thank you for choosing VOGUE. Your style, our priority.
          </p>
        </form>

        {/* ORDER SUMMARY */}
        <aside className="checkout-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div
              className="checkout-product"
              key={`${item.id}-${item.size}`}
            >
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>
                  Size: {item.size} | Qty: {item.quantity}
                </p>
                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            </div>
          ))}

          <div className="summary-divider" />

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
        </aside>
      </section>
    </main>
  );
}

export default Checkout;
