import { FaShoppingCart } from "react-icons/fa";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="dashboard-container">
      {/* ✅ Fixed cart icon with badge directly above it */}
      <div className="fixed-cart-icon" onClick={() => navigate("/invoice")}>
        <FaShoppingCart size={28} color="#007bff" />
        {cartCount > 0 && (
          <span className="cart-count-badge">{cartCount}</span>
        )}
      </div>

      <nav className="dashboard-nav">
        <div className="nav-left">
          <Link to="" className="dashboard-link">Laptops</Link>
          <Link to="dashboard/mobiles" className="dashboard-link">Mobiles</Link>
          <Link to="dashboard/headphones" className="dashboard-link">Headphones</Link>
        </div>
      </nav>

      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;

