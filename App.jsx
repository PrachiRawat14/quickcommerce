import React, { useEffect, useState } from "react";
import Home from "./Home";
import Dashboard from "./Dashboard";
import "./styles.css";
import data from "./data.json";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filtered, setFiltered] = useState([]);

  const searchProduct = () => {
    const result = data.filter((d) =>
      d.item.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFiltered(result);
  };

  return (
    <div>
      <Home
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        searchProduct={searchProduct}
      />
      <Dashboard filtered={filtered} />
    </div>
  );
}

export default App;
