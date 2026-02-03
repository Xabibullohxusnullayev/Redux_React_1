import React, { useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectedProducts,
  removeSelectedProduct,
} from "../redux/actions/productActions";
import "../productDetail.css";

const ProductDetail = () => {
  const { productId } = useParams();
  const product = useSelector((state) => state.product);
  const dispatch = useDispatch();

  const { image, title, price, category, description } = product || {};

  const fetchProductDetail = async (id) => {
    try {
      const response = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );
      dispatch(selectedProducts(response.data));
    } catch (err) {
      console.log("Err: ", err);
    }
  };

  useEffect(() => {
    if (productId) fetchProductDetail(productId);
    return () => dispatch(removeSelectedProduct());
  }, [productId, dispatch]);

  if (Object.keys(product || {}).length === 0) {
    return <div className="pd-loading">Loading product...</div>;
  }

  return (
    <div className="pd-container">
      <div className="pd-card">
        <div className="pd-image-box">
          <img src={image} alt={title} />
        </div>

        <div className="pd-content">
          <span className="pd-category">{category}</span>
          <h1 className="pd-title">{title}</h1>
          <p className="pd-description">{description}</p>

          <div className="pd-footer">
            <span className="pd-price">${price}</span>
            <button className="pd-btn">
              <span>Add to Cart</span>
              <i className="shop icon"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
