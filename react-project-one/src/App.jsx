import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MyComponent from './MyComponent'


function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const foodItems = [
    {
      id: 1,
      name: "Margherita Pizza",
      price: 249,
      category: "Pizza",
      img: "https://safrescobaldistatic.blob.core.windows.net/media/2022/11/PIZZA-MARGHERITA.jpg"
    },
    {
      id: 2,
      name: "Veg Burger",
      price: 149,
      category: "Burger",
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349"
    },
    {
      id: 3,
      name: "Pasta Alfredo",
      price: 199,
      category: "Pasta",
      img: "https://s3.amazonaws.com/static.realcaliforniamilk.com/media/recipes_2/fettuccine-alfredo-with-creme-fraiche.jpg"
    },
    {
      id: 4,
      name: "Chocolate Shake",
      price: 129,
      category: "Drinks",
      img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699"
    },
    {
      id: 5,
      name: "Biryani",
      price: 299,
      category: "Indian",
      img: "https://www.cookingcarnival.com/wp-content/uploads/2025/09/Vegetable-Dum-Biryani-5.jpg"
    },
    {
      id: 6,
      name: "French Fries",
      price: 99,
      category: "Snacks",
      img: "https://images.unsplash.com/photo-1576107232684-1279f390859f"
    }
  ];

  const categories = ["All", "Pizza", "Burger", "Pasta", "Drinks", "Indian", "Snacks"];

  const filteredItems = foodItems.filter(
    (item) =>
      (selectedCategory === "All" || item.category === selectedCategory) &&
      item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <div className="container nav-inner">
          <h2 className="logo">🍔 Craving</h2>

          <input
            type="text"
            placeholder="Search for dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Order Food Anytime, Anywhere</h1>
          <p>Fresh meals delivered to your doorstep.</p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container categories">
        {categories.map((cat, index) => (
          <button
            key={index}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* FOOD GRID */}
      <section className="container food-grid">
        {filteredItems.map((item) => (
          <div className="card" key={item.id}>
            <div className="img-wrapper">
              <img src={item.img} alt={item.name} />
            </div>

            <div className="card-body">
              <h3>{item.name}</h3>
              <div className="price-row">
                <span>₹{item.price}</span>
                <button>Add</button>
              </div>
            </div>
          </div>
        ))}
      </section>

    </div>
  );
}

export default App;
