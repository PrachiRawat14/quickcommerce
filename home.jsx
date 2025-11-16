import React from "react";
import "./styles.css";

export default function Home({ searchTerm, setSearchTerm, searchProduct }) {
  return (
    <div>
      <div className="navbar">QuickCommerce Price Analyzer</div>

      <div className="hero">
        <h1>Track Prices Across Zepto, Blinkit, Instamart & More</h1>
        <p>Compare price • availability • delivery • ratings</p>

        <input
          className="search-box"
          placeholder="Search product name…"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button className="button" onClick={searchProduct}>Search</button>
      </div>
    </div>
  );
}
