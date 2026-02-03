import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./index.css";

const ProductComponent = () => {
  const products = useSelector((state) => state.allProducts.products) || [];

  return (
    <div className="pg-container">
      <div className="pg-grid">
        {products.map((product) => {
          const { id, title, price, image, category } = product;
          return (
            <Link to={`/product/${id}`} className="pg-card" key={id}>
              <div className="pg-image-box">
                <img src={image} alt={title} />
              </div>

              <div className="pg-content">
                <span className="pg-category">{category}</span>
                <h3 className="pg-title">{title}</h3>
                <div className="pg-footer">
                  <span className="pg-price">${price}</span>
                  <span className="pg-cta">View</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default ProductComponent;
