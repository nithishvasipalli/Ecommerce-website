import { FaShoppingCart } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./DetailedProduct.css";

const DetailedProduct = () => {
  const location = useLocation();
  const product = location.state;
  const { pimage, pname, pcost, pqty } = product;
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const { addToCart, cartItemCount, cartItems } = useCart(); // 🆕 cartItems added

  const incrementQty = () => {
    if (quantity < pqty) setQuantity(quantity + 1);
  };

  const decrementQty = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleCartClick = () => {
    navigate("/invoice");
  };

  return (
    <div className="product-detail-container">
      <div className="product-detail-card">
        <div className="product-card-cart-icon">
          <FaShoppingCart
            size={24}
            color="#1e88e5"
            onClick={handleCartClick} // ✅ Updated handler
          />
          {cartItemCount > 0 && (
            <span className="cart-count-badge">{cartItemCount}</span>
          )}
        </div>

        <div className="product-detail-image-section">
          <img src={pimage} alt="Product" className="product-detail-image" />
        </div>

        <div className="product-detail-info">
          <h2 className="product-detail-name">Product: {pname}</h2>
          <p className="product-detail-price">
            Price: <i className="fa fa-rupee"></i> {pcost}
          </p>
          <p className="product-detail-qty">Available Quantity: {pqty}</p>

          <div className="qty-adjust-section">
            <button onClick={decrementQty} className="qty-btn">−</button>
            <span className="qty-value">{quantity}</span>
            <button onClick={incrementQty} className="qty-btn">+</button>
          </div>

          <button
            className="product-detail-button"
            onClick={() => {
              addToCart({ ...product, quantity });
              alert("Product added to cart!");
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailedProduct;

