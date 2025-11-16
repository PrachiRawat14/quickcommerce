import React from "react";
import CardComponent from "./CardComponent";
import TrendChart from "./Charts";
import "./styles.css";

export default function Dashboard({ filtered }) {
  if (filtered.length === 0) return null;

  const best = filtered.reduce((a, b) => (a.price < b.price ? a : b));
  const outStocks = filtered.filter(p => p.availability === "out of stock").length;

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Analysis Results</h2>

      <div className="cards">
        <CardComponent title="Best Price" value={`${best.platform} - ₹${best.price}`} />
        <CardComponent title="Availability" value={`${outStocks} Out of Stock`} />
        <CardComponent title="Fastest Delivery" value={`${filtered[0].delivery_time} mins`} />
      </div>

      <div className="analytics">
        <h3>Price Trend</h3>
        <TrendChart />
      </div>
    </div>
  );
}
