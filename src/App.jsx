
import { useEffect, useState } from "react";
import {
  ShoppingCart,
  Heart,
  Search,
  Truck,
  RotateCcw,
  Headphones,
  Phone,
  MapPin,
  Clock,
  X,
  Menu,
  Trash2
} from "lucide-react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Elegant Embroidered Maxi Dress",
    price: 69.99,
    oldPrice: 89.99,
    image: "/images/black3.jpg",
    category: "Maxi Dresses",
    reviews: 248,
    bestSeller: true
  },
  {
    id: 2,
    name: "Chiffon Belted Dress",
    price: 54.99,
    oldPrice: 69.99,
    image: "/images/purple.jpg",
    category: "Casual Dresses",
    reviews: 137
  },
  {
    id: 3,
    name: "Formal Evening Dress",
    price: 79.99,
    oldPrice: 99.99,
    image: "/images/black1.jpg",
    category: "Evening Dresses",
    reviews: 312,
    bestSeller: true
  },
{
  id: 4,
  name: "Floral Long Dress",
  price: 49.99,
  oldPrice: 64.99,
  image: "/images/pinky.jpg",
  category: "Party Dresses",
  reviews: 96
},
  {
    id: 5,
    name: "Modest Tiered Dress",
    price: 59.99,
    oldPrice: 74.99,
    image: "/images/black2.jpg",
    category: "Modest Dresses",
    reviews: 118
  }
];

 const categories = [
  { name: "Maxi Dresses", image: "/images/black3.jpg" },
  { name: "Evening Dresses", image: "/images/black1.jpg" },
  { name: "Casual Dresses", image: "/images/purple.jpg" },
  { name: "Modest Dresses", image: "/images/black2.jpg" },
  { name: "Party Dresses", image: "/images/pinky.jpg" },
  { name: "New Arrivals", icon: "NEW" },
  { name: "Sale", icon: "%" }
];

function StoreDetails() {
  return (
    <div className="store-details">
      <section>
        <Phone aria-hidden="true" />
        <h3>Call Us</h3>
        <a href="tel:+16144464349">(614) 446-4349</a>
        <a
          className="snapchat-link"
          href="https://www.snapchat.com/add/faynustaqalbiga"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>
            <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="white" stroke="black" strokeWidth="1.4" strokeLinejoin="round"
                d="M12 1.5C7 1.5 5.6 5 6 9c-3-1.3-4 1.2-.8 2.3 1.9.7-.8 5-4 5.8.4 1.3 2.2 1.2 3.6 1.7l.5 1.6c3.8-.9 4 2 6.7 2s2.9-2.9 6.7-2l.5-1.6c1.4-.5 3.2-.4 3.6-1.7-3.2-.8-5.9-5.1-4-5.8C22 10.2 21 7.7 18 9c.4-4-1-7.5-6-7.5Z"
              />
            </svg>
            Follow Us on Snapchat
          </span>
          @faynustaqalbiga
        </a>
      </section>
      <section>
        <MapPin aria-hidden="true" />
        <h3>Our Location</h3>
        <address>
          Banadir Mall, Second Floor, Room 7<br />
          3248 Cleveland Ave<br />
          Columbus, OH 43224
        </address>
        <a
          href="https://www.google.com/maps/dir/?api=1&destination=3248+Cleveland+Ave+Columbus+OH+43224"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Directions
        </a>
      </section>
      <section>
        <Clock aria-hidden="true" />
        <h3>Hours of Operation</h3>
        <p className="store-hours">
          <time dateTime="12:00">12:00 PM</time> – <time dateTime="21:00">9:00 PM</time>
        </p>
      </section>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isContact, setIsContact] = useState(window.location.hash === "#contact");

  useEffect(() => {
    function syncPage() {
      setIsContact(window.location.hash === "#contact");
      setMenuOpen(false);
    }
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  useEffect(() => {
    document.title = isContact ? "Contact | Hamdoush Fashion" : "Hamdoush Fashion";
    if (isContact) window.scrollTo({ top: 0, behavior: "instant" });
    else if (window.location.hash === "#products") {
      document.getElementById("products")?.scrollIntoView();
    }
  }, [isContact]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((previous) => {
      const existing = previous.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const selectCategory = (name) => {
    if (isContact) window.location.hash = "products";
    setCategory(name);
    setMenuOpen(false);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      category === "New Arrivals" ||
      (category === "Sale" && product.oldPrice > product.price) ||
      (category === "Best Sellers" && product.bestSeller) ||
      (category === "Wishlist" && wishlist.includes(product.id)) ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="website">

      {/* Top Bar */}
      <div className="top-bar">
        <span><Truck size={18} /> Free Shipping on Orders $75+</span>
        <span><RotateCcw size={18} /> Easy Returns (30 Days)</span>
        <span><Headphones size={18} /> Customer Support</span>
      </div>

      {/* Navigation */}
      <header className="navbar">
        <button
          className="mobile-menu icon-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
        >
          <Menu />
        </button>

        <h1 className="logo">
          <img src="/images/hamdoush.png" alt="Hamdoush Fashion - Women's Dresses" />
        </h1>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <button onClick={() => {
            if (isContact) window.location.hash = "";
            setCategory("All");
            setSearch("");
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}>Home</button>

          <button onClick={() => selectCategory("All")}>
            Dresses
          </button>

          <button onClick={() => selectCategory("New Arrivals")}>
            New Arrivals
          </button>

          <button onClick={() => selectCategory("Best Sellers")}>
            Best Sellers
          </button>

          <a
            href="#contact"
            aria-current={isContact ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
        </nav>

        <div className="nav-actions">
          <div className="search-box">
            <input
              type="search"
              placeholder="Search for dresses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              aria-label="Search"
              onClick={() => selectCategory("All")}
            >
              <Search size={20} />
            </button>
          </div>

          <button
            className="icon-button"
            onClick={() => selectCategory("Wishlist")}
            aria-label="Wishlist"
          >
            <Heart size={27} />
            <span className="count">{wishlist.length}</span>
          </button>

          <button
            className="icon-button"
            onClick={() => setCartOpen(true)}
            aria-label="Shopping cart"
          >
            <ShoppingCart size={27} />
            <span className="count">{cartCount}</span>
          </button>
        </div>
      </header>

      {isContact ? (
        <main className="contact-page">
          <h2>Contact Us</h2>
          <StoreDetails />
        </main>
      ) : (
        <main>
          {/* Hero Banner */}
          <section className="hero">
            <div className="hero-content">
              <p className="hero-label">DISCOVER YOUR STYLE</p>

              <h2>
                Women's<br />
                Dresses Collection
              </h2>

              <p>Elegant • Modest • Trendy</p>

              <button
                className="shop-button"
                onClick={() => selectCategory("All")}
              >
                Shop Now →
              </button>
            </div>
          </section>

          {/* Categories */}
          <section className="categories">
            {categories.map((item) => (
              <button
                key={item.name}
                className={`category ${
                  category === item.name ? "selected" : ""
                }`}
                onClick={() => selectCategory(item.name)}
              >
                <div className="category-circle">
                  {item.image ? (
                    <img src={item.image} alt={item.name} />
                  ) : (
                    <span>{item.icon}</span>
                  )}
                </div>

                <p>{item.name}</p>
              </button>
            ))}
          </section>

          {/* Products */}
          <section className="products-section" id="products">
            <div className="section-heading">
              <h2>
                {category === "All" ? "Our Collection" : category}
              </h2>

              <button onClick={() => {
                setCategory("All");
                setSearch("");
              }}>
                View All →
              </button>
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />

                    {product.bestSeller && (
                      <span className="best-seller">Best Seller</span>
                    )}

                    <button
                      className="favorite-button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Toggle wishlist"
                    >
                      <Heart
                        size={21}
                        fill={
                          wishlist.includes(product.id)
                            ? "#e91e63"
                            : "none"
                        }
                        color={
                          wishlist.includes(product.id)
                            ? "#e91e63"
                            : "#70246f"
                        }
                      />
                    </button>
                  </div>

                  <div className="product-info">
                    <h3>{product.name}</h3>

                    <div className="rating">
                      ★★★★★ <span>({product.reviews})</span>
                    </div>

                    <div className="price-row">
                      <strong>${product.price.toFixed(2)}</strong>

                      <del>${product.oldPrice.toFixed(2)}</del>

                      <span className="discount">
                        {Math.round(
                          (1 - product.price / product.oldPrice) * 100
                        )}% OFF
                      </span>
                    </div>

                    <button
                      className="add-to-cart"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <p className="empty-message">No dresses found.</p>
            )}
          </section>
        </main>
      )}

      {/* Shopping Cart */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-header">
              <h2>Shopping Cart ({cartCount})</h2>

              <button
                className="icon-button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                <X />
              </button>
            </div>

            {cart.length === 0 && (
              <p className="empty-message">Your cart is empty.</p>
            )}

            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>
                  <p>${item.price.toFixed(2)}</p>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <button
                  className="icon-button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}

            <div className="cart-total">
              <h3>Total: ${cartTotal.toFixed(2)}</h3>

              <button
                className="add-to-cart"
                disabled={cart.length === 0}
                onClick={() =>
                  alert("Payment integration is coming soon.")
                }
              >
                Proceed to Checkout
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Footer */}
      <footer className="store-footer">
        <h2>HAMDOUSH FASHION</h2>
        <p>Elegant &bull; Modest &bull; Trendy</p>

        {!isContact && <StoreDetails />}
        <p>&copy; {new Date().getFullYear()} HAMDOUSH FASHION. All rights reserved.</p>
      </footer>
    </div>
  );
}
