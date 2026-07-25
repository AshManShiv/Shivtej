import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

// 🔹 Header with Cart Icon
function Header({ cartCount }) {
  return (
    <header className="hero">
      <div className="header-content">
        <h1>WELCOME TO OUR FOOTBALL JERSEY STORE ⚽</h1>
        <p>Your One-Stop Shop for Authentic Football Jerseys</p>
        <p>Get the Latest Kits from Top Clubs & National Teams!</p>
        <Link to="/cart" className="cart-link">
          🛒 Cart <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}

// 🔹 Home Page
function Home({ categories, cartCount }) {
  return (
    <div className="store-container">
      <Header cartCount={cartCount} />
      <section className="grid">
        {categories.map((cat, index) => (
          <div key={index} className="card">
            <img src={cat.image} alt={cat.title} className="card-img" />
            <div className="card-content">
              <h2>{cat.title}</h2>
              <p>{cat.description}</p>
              <Link to={cat.path}>
                <button className="shop-btn">Shop Now</button>
              </Link>
            </div>
          </div>
        ))}
      </section>
      <footer className="footer">
        <p>© 2026 Football Jersey Store. All rights reserved.</p>
      </footer>
    </div>
  );
}

// 🔹 World Cup Jerseys Page (Updated)
function WorldCupPage({ addToCart, cartCount }) {
  const jerseys = [
    { name: "Argentina 2026 Home Jersey", image: "/images/worldcup-argentina.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Brazil 2026 Home Jersey", image: "/images/worldcup-brazil.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Spain 2026 Home Jersey", image: "/images/worldcup-spain.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Germany 2026 Home Jersey", image: "/images/worldcup-germany.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Spain 2026 Away Jersey", image: "/images/worldcup-spain-away.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Brazil 2026 Away Jersey", image: "/images/worldcup-brazil-away.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "France 2026 Home Jersey", image: "/images/worldcup-france-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Argentina 2026 Away Jersey", image: "/images/worldcup-argentina-away.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Portugal 2026 Home Jersey", image: "/images/worldcup-portugal-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Portugal 2026 Away Jersey", image: "/images/worldcup-portugal-away.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Portugal Panther Special Edition", image: "/images/worldcup-portugal-panther.jpg", sizes: ["S","M","L","XL"], price: "1990rs or 22$" },
    { name: "Japan 2026 Home Jersey", image: "/images/worldcup-japan-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Mexico 2026 Home Jersey", image: "/images/worldcup-mexico-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },

  ];

  return (
    <div className="category-page">
      <Header cartCount={cartCount} />
      <section className="grid">
        {jerseys.map((jersey, index) => (
          <div key={index} className="card">
            <img src={jersey.image} alt={jersey.name} className="card-img" />
            <div className="card-content">
              <h2>{jersey.name}</h2>
              <p>Available Sizes: {jersey.sizes.join(", ")}</p>
              <p className="price">{jersey.price}</p>
              {jersey.sizes.map((size) => (
                <button
                  key={size}
                  className="shop-btn"
                  onClick={() => addToCart(jersey, size)}
                >
                  Add {size}
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>
      <Link to="/">
        <button className="shop-btn">Back to Home</button>
      </Link>
    </div>
  );
}


	
	
	// 🔹 Latest Jerseys Page (Updated)
function LatestPage({ addToCart, cartCount }) {
  const jerseys = [
    { name: "Real Madrid 2026 Home Jersey", image: "/images/latest-madrid-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Real Madrid 2026 Away Jersey", image: "/images/latest-madrid-away.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Barcelona 2026 Home Jersey", image: "/images/latest-barcelona-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Barcelona 2026 Away Jersey", image: "/images/latest-barcelona-away.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Barcelona Travis Scott Jersey", image: "/images/barcelona-travis-scott.jpg", sizes: ["S","M","L","XL"], price: "1990rs or 22$" },
    { name: "Liverpool 2026 Home Jersey", image: "/images/latest-liverpool-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Liverpool 2026 Away Jersey", image: "/images/latest-liverpool-away.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "AC Milan 2026 Home Jersey", image: "/images/latest-acmilan-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Manchester United 2026 HomeJersey", image: "/images/latest-manunited-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Bayern Munich 2026 Home Jersey", image: "/images/latest-bayern-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Chelsea 2026 Home Jersey", image: "/images/latest-chelsea-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Arsenal 2026 Home Jersey", image: "/images/latest-arsenal-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Inter Miami 2026 Home Jersey", image: "/images/latest-intermiami-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Inter Miami 2026 Third Jersey", image: "/images/latest-intermiami-third.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    { name: "Manchester City 2026 Home Jersey", image: "/images/latest-mancity-home.jpg", sizes: ["S","M","L","XL"], price: "1750rs or 19$" },
    ];

  return (
    <div className="category-page">
      <Header cartCount={cartCount} />
      <section className="grid">
        {jerseys.map((jersey, index) => (
          <div key={index} className="card">
            <img src={jersey.image} alt={jersey.name} className="card-img" />
            <div className="card-content">
              <h2>{jersey.name}</h2>
              <p>Available Sizes: {jersey.sizes.join(", ")}</p>
              <p className="price">{jersey.price}</p>
              {jersey.sizes.map((size) => (
                <button
                  key={size}
                  className="shop-btn"
                  onClick={() => addToCart(jersey, size)}
                >
                  Add {size}
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>
      <Link to="/">
        <button className="shop-btn">Back to Home</button>
      </Link>
    </div>
  );
}

// 🔹 Full Sleeves Page
function FullSleevesPage({ addToCart, cartCount }) {
  const jerseys = [
    { name: "Madrid 2026 Home Jersey FULL SLEVES", image: "/images/full-sleves-madrid.jpg", sizes: ["S", "M", "L", "XL"], price: "1850rs or 20$" },
    { name: "Liverpool 2026 Home Jersey FULL SLEVES", image: "/images/full-sleves-liverpool-home.jpg", sizes: ["S", "M", "L", "XL"], price: "1850rs or 20$" },
    { name: "Liverpool 2026 Away Jersey FULL SLEVES", image: "/images/full-sleves-liverpool-away.jpg", sizes: ["S", "M", "L", "XL"], price: "1850rs or 20$" },
    { name: "Aregentina 2026 Away Jersey FULL SLEVES", image: "/images/full-sleves-argentina.jpg", sizes: ["S", "M", "L", "XL"], price: "1850rs or 20$" }
  ];

  return (
    <div className="category-page">
      <Header cartCount={cartCount} />
      <section className="grid">
        {jerseys.map((jersey, index) => (
          <div key={index} className="card">
            <img src={jersey.image} alt={jersey.name} className="card-img" />
            <div className="card-content">
              <h2>{jersey.name}</h2>
              <p>Available Sizes: {jersey.sizes.join(", ")}</p>
              <p className="price">{jersey.price}</p>
              {jersey.sizes.map((size) => (
                <button
                  key={size}
                  className="shop-btn"
                  onClick={() => addToCart(jersey, size)}
                >
                  Add {size}
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>
      <Link to="/">
        <button className="shop-btn">Back to Home</button>
      </Link>
    </div>
  );
}

// 🔹 Cart Page with Checkout
function CartPage({ cart, cartCount, checkout, whatsappLink }) {
  return (
    <div className="category-page">
      <Header cartCount={cartCount} />
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index}>
              {item.name} - Size: {item.size} - {item.price}
            </li>
          ))}
        </ul>
      )}
      {cart.length > 0 && (
        <>
          <button className="shop-btn" onClick={checkout}>
            Proceed to Checkout
          </button>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shop-btn whatsapp-btn"
          >
            Order on WhatsApp
          </a>
        </>
      )}
      <Link to="/">
        <button className="shop-btn">Back to Home</button>
      </Link>
    </div>
  );
}

// 🔹 Main App
export default function App() {
  const categories = [
    { title: "World Cup Jerseys", description: "Official jerseys from top national teams.", image: "/images/worldcup.jpg", path: "/worldcup" },
    { title: "Latest Jerseys", description: "Fresh arrivals from your favorite clubs.", image: "/images/latest.jpg", path: "/latest" },
    { title: "Full Sleeves Jerseys", description: "Stay warm and stylish on the pitch.", image: "/images/full.jpg", path: "/full" },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (jersey, size) => {
    setCart([...cart, { ...jersey, size }]);
  };

  const checkout = () => {
    alert("✅ Order placed successfully! Thank you for shopping with us.");
    setCart([]); // clear cart after checkout
  };

  const whatsappPhone = "917066115115"; // Replace with your WhatsApp number, without + or dashes
  const createWhatsAppLink = (cartItems) => {
    const header = "Hello, I want to order these jerseys:";
    const itemLines = cartItems
      .map((item, index) => `${index + 1}. ${item.name} - Size: ${item.size} - ${item.price}`)
      .join("\n");
    const footer = "\nPlease confirm stock, price, and delivery details.\nName:\nAddress:";
    const message = `${header}\n${itemLines}${footer}`;
    return `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
  };

  const whatsappLink = createWhatsAppLink(cart);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home categories={categories} cartCount={cart.length} />} />
        <Route path="/worldcup" element={<WorldCupPage addToCart={addToCart} cartCount={cart.length} />} />
        <Route path="/latest" element={<LatestPage addToCart={addToCart} cartCount={cart.length} />} />
        <Route
          path="/cart"
          element={<CartPage cart={cart} cartCount={cart.length} checkout={checkout} whatsappLink={whatsappLink} />}
        />
        {/* Optional placeholders for future sections */}
        <Route path="/full" element={<FullSleevesPage addToCart={addToCart} cartCount={cart.length} />} />
      </Routes>
    </Router>
  );
}
