
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function OrderSuccess() {
  const [order, setOrder] = useState(null);
  const [checked, setChecked] = useState(false);
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (hasLoaded.current === true) {
      return;
    }

    hasLoaded.current = true;

    const savedOrder = localStorage.getItem("vogue-last-order");

    if (savedOrder) {
      try {
        const parsedOrder = JSON.parse(savedOrder);
        setOrder(parsedOrder);
        localStorage.removeItem("vogue-last-order");
      } catch {
        localStorage.removeItem("vogue-last-order");
      }
    }

    setChecked(true);
  }, []);

  if (checked === false) {
    return null;
  }

  if (!order) {
    return (
      <main className="order-success-page">
        <div className="success-container">
          <h1>No Recent Order Found</h1>
          <p>Please place an order to see your confirmation.</p>

          <Link to="/products" className="success-home-btn">
            CONTINUE SHOPPING
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="order-success-page">
      <div className="success-container">

        <div className="success-icon">
          <svg
            width="55"
            height="55"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <span className="success-label">
          VOGUE ORDER CONFIRMATION
        </span>

        <h1>Thank You for Your Order!</h1>

        <p className="success-message">
          Your order has been successfully placed.
          We appreciate you choosing VOGUE.
        </p>

        <div className="order-confirmation-card">

          <div className="confirmation-row">
            <span>Order ID</span>
            <strong>{order.orderId}</strong>
          </div>

          <div className="confirmation-row">
            <span>Order Date</span>
            <strong>{order.orderDate}</strong>
          </div>

          <div className="confirmation-row">
            <span>Customer</span>
            <strong>{order.customer.fullName}</strong>
          </div>

          <div className="confirmation-row">
            <span>Email</span>
            <strong>{order.customer.email}</strong>
          </div>

          <div className="confirmation-row">
            <span>Payment Method</span>
            <strong>{order.paymentMethod || "Not specified"}</strong>
          </div>

          <div className="summary-divider" />

          <div className="confirmation-row confirmation-total">
            <span>Order Total</span>
            <strong>${order.total.toFixed(2)}</strong>
          </div>

        </div>

        <div className="success-actions">
          <Link to="/products" className="success-home-btn">
            CONTINUE SHOPPING
          </Link>

          <Link to="/" className="success-back-link">
            Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}

export default OrderSuccess;
