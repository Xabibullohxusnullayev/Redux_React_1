import React from "react";
import Header from "./Header.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductListing from "./ProductListing.jsx";
import ProductDetail from "./ProductDetail.jsx";

const App = () => {
  return (
    <div className="App">
      <Router>
        <Header />

        <Routes>
          <Route path="/" element={<ProductListing />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="*" element={<h2>404 Not Found</h2>} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
