
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  if (!product) {
    return (
      <main className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/products">Back to Shop</Link>
      </main>
    );
  }

  const handleAddToCart = () => {
    if (selectedSize === "") {
      setMessageType("error");
      setAddedMessage("Please select a size first.");
      return;
    }

    addToCart(product, selectedSize, quantity);

    setMessageType("success");
    setAddedMessage("Added to your bag successfully!");
  };

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
    setAddedMessage("");
    setMessageType("");
  };

  return (
    <main className="product-details-page">
      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className="product-details-container">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <span className="product-details-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <h2 className="product-details-price">
            ${product.price.toFixed(2)}
          </h2>

          <p className="product-details-description">
            {product.description}
          </p>

          <div className="product-details-color">
            <span>Color:</span>
            <strong>{product.color}</strong>
          </div>

          <div className="product-size-section">
            <span className="product-size-label">Select Size</span>

            <div className="product-size-options">
              {product.sizes.map((size) => (
                <button
                  type="button"
                  key={size}
                  className={
                    selectedSize === size
                      ? "product-size-btn selected"
                      : "product-size-btn"
                  }
                  onClick={() => handleSizeSelect(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="product-quantity-section">
            <span className="product-quantity-label">Quantity</span>

            <div className="product-quantity-control">
              <button
                type="button"
                onClick={() =>
                  setQuantity((current) =>
                    Math.max(1, current - 1)
                  )
                }
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((current) => current + 1)
                }
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            className="add-cart-btn"
            onClick={handleAddToCart}
          >
            ADD TO CART — ${(product.price * quantity).toFixed(2)}
          </button>

          {addedMessage && (
            <p
              className={`added-to-cart-message ${messageType}`}
              role="status"
            >
              {addedMessage}
            </p>
          )}

          <div className="product-extra-info">
            <p>✓ Premium Quality</p>
            <p>✓ Carefully Selected Materials</p>
            <p>✓ Timeless Design</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
