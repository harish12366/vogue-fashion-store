
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import products from "../data/products";

function Products() {
  const [searchParams] = useSearchParams();

  const initialCategory = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");

  const categories = ["All", "Women", "Men", "Accessories"];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (searchTerm.trim() !== "") {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortOrder === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOrder === "featured") {
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return result;
  }, [selectedCategory, searchTerm, sortOrder]);

  return (
    <main className="products-page">
      {/* Page Header */}
      <section className="products-header">
        <span>THE VOGUE COLLECTION</span>
        <h1>Discover Your Style</h1>
        <p>Timeless essentials, thoughtfully curated for you.</p>
      </section>

      {/* Shop Controls */}
      <section className="products-container">
        <div className="shop-toolbar">
          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category ? "filter-btn active" : "filter-btn"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="shop-actions">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="product-search"
            />

            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              className="sort-select"
            >
              <option value="featured">Featured</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Count */}
        <div className="products-count">
          <p>{filteredProducts.length} Products</p>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <Link
                to={`/product/${product.id}`}
                className="product-card"
                key={product.id}
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>

                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.category}</p>
                  <div className="product-price">
                    ${product.price}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="no-products">
            <h2>No Products Found</h2>
            <p>Try another search or category.</p>

            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchTerm("");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Products;
