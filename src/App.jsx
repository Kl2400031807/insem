import React, { useState } from "react";

const PRODUCTS = [
  { name: "Notebook", price: 120, category: "Stationery" },
  { name: "Pen", price: 20, category: "Stationery" },
  { name: "Laptop", price: 55000, category: "Electronics" },
  { name: "Headphones", price: 2000, category: "Electronics" },
  { name: "Backpack", price: 900, category: "Bags" },
  { name: "Sling Bag", price: 750, category: "Bags" },
  { name: "Smartwatch", price: 3500, category: "Electronics" },
  { name: "File Folder", price: 60, category: "Stationery" },
];

const categories = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="page">
      <header>
        <h1>🛍️ Product List with Category Filter</h1>
        <p>Choose a category to filter products below</p>
      </header>

      <div className="filter-bar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <main className="product-grid">
        {filteredProducts.map((p, i) => (
          <div key={i} className="product-card">
            <div className="product-name">{p.name}</div>
            <div className="product-category">{p.category}</div>
            <div className="product-price">₹{p.price}</div>
          </div>
        ))}
      </main>
    </div>
  );
}
