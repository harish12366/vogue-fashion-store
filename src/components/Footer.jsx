
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            VOGUE
          </Link>

          <p>
            Timeless style. Modern elegance.
            Discover fashion that defines you.
          </p>
        </div>

        {/* Explore */}
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/products?category=Women">Women</Link>
          <Link to="/products?category=Men">Men</Link>
          <Link to="/products?category=Accessories">Accessories</Link>
        </div>

        {/* Customer Care */}
        <div className="footer-column">
          <h3>Customer Care</h3>
          <a href="mailto:support@vogue.com">Contact Us</a>
          <a href="mailto:support@vogue.com">Shipping & Returns</a>
          <a href="mailto:support@vogue.com">Privacy Policy</a>
          <a href="mailto:support@vogue.com">Terms & Conditions</a>
        </div>

        {/* Social Media */}
        <div className="footer-column">
          <h3>Follow Us</h3>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">
            Pinterest
          </a>
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>

      </div>

      
{/* Payment Methods */}
<div className="footer-payments">
  <span>WE ACCEPT</span>

  <div className="payment-logos">
    <img
      src="https://commons.wikimedia.org/wiki/Special:FilePath/Google_Pay_Logo.svg"
      alt="Google Pay"
    />

    <img
      src="https://commons.wikimedia.org/wiki/Special:FilePath/Paytm_Logo_(standalone).svg"
      alt="Paytm"
    />

    <img
      src="https://commons.wikimedia.org/wiki/Special:FilePath/Visa_Inc._logo_(2021%E2%80%93present).svg"
      alt="Visa"
    />

    <img
      src="https://commons.wikimedia.org/wiki/Special:FilePath/MasterCard_Logo.svg"
      alt="Mastercard"
    />
  </div>
</div>


      <div className="footer-bottom">
        <p>© 2026 VOGUE. All rights reserved.</p>
        <p>Designed for timeless living.</p>
      </div>
    </footer>
  );
}

export default Footer;
