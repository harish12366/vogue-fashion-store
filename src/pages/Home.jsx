
import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span>Autumn / Winter Edit</span>
          <h1>DEFINE YOUR STYLE</h1>
          <p>Discover the latest fashion essentials</p>

          <Link to="/products" className="hero-button">
            SHOP NOW
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section categories">
        <div className="section-heading">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Shop By Category</h2>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
              alt="Women Fashion"
            />
            <div className="category-info">
              <h3>Women</h3>
              <Link to="/products?category=Women">
                Explore Collection
              </Link>
            </div>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800"
              alt="Men Fashion"
            />
            <div className="category-info">
              <h3>Men</h3>
              <Link to="/products?category=Men">
                Explore Collection
              </Link>
            </div>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800"
              alt="Accessories"
            />
            <div className="category-info">
              <h3>Accessories</h3>
              <Link to="/products?category=Accessories">
                Explore Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Now Section */}
      <section className="section trending-products">
        <div className="section-heading">
          <span>CURATED FOR YOU</span>
          <h2>Trending Now</h2>
          <p>Discover our most loved pieces this season.</p>
        </div>

        <div className="product-grid">

          {/* Product 1 */}
          <Link to="/product/1" className="product-card">
            <div className="product-image-wrapper">
              <img
                className="product-image"
                src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
                alt="Tailored Wool Coat"
              />
              <span className="product-view">
                VIEW PRODUCT
              </span>
            </div>

            <div className="product-info">
              <span className="product-category">WOMEN</span>
              <h3>Tailored Wool Coat</h3>
              <p className="product-price">$480.00</p>
            </div>
          </Link>

          {/* Product 2 */}
          <Link to="/product/2" className="product-card">
            <div className="product-image-wrapper">
              <img
                className="product-image"
                src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"
                alt="Cashmere Tailored Blazer"
              />
              <span className="product-view">
                VIEW PRODUCT
              </span>
            </div>

            <div className="product-info">
              <span className="product-category">MEN</span>
              <h3>Cashmere Tailored Blazer</h3>
              <p className="product-price">$620.00</p>
            </div>
          </Link>

          {/* Product 3 */}
          <Link to="/product/3" className="product-card">
            <div className="product-image-wrapper">
              <img
                className="product-image"
                src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700"
                alt="Ribbed Merino Turtleneck"
              />
              <span className="product-view">
                VIEW PRODUCT
              </span>
            </div>

            <div className="product-info">
              <span className="product-category">WOMEN</span>
              <h3>Ribbed Merino Turtleneck</h3>
              <p className="product-price">$240.00</p>
            </div>
          </Link>

          {/* Product 4 */}
          <Link to="/product/4" className="product-card">
            <div className="product-image-wrapper">
              <img
                className="product-image"
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"
                alt="Minimalist Calfskin Tote"
              />
              <span className="product-view">
                VIEW PRODUCT
              </span>
            </div>

            <div className="product-info">
              <span className="product-category">ACCESSORIES</span>
              <h3>Minimalist Calfskin Tote</h3>
              <p className="product-price">$540.00</p>
            </div>
          </Link>

        </div>
      </section>
    </main>
  );
}

export default Home;
