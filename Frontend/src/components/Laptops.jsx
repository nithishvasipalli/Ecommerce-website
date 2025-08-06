import axios from "axios";
import "./Products.css"; // We'll update this with a professional layout
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Laptops = () => {
  const [laptops, setLaptops] = useState([]);
  const navigate = useNavigate();

  const get_laptops = async () => {
    const { data } = await axios.get(`http://localhost:8000/laptops`);
    setLaptops(data);
  };

  useEffect(() => {
    get_laptops();
  }, []);

  const details_product = (Product) => {
    navigate("/detailed", { state: Product });
  };

  return (
    <div className="products-grid">
      {laptops.map((laptop, index) => (
        <div
          key={index}
          className="product-card"
          onClick={() => details_product(laptop)}
        >
          <img src={laptop.pimage} alt="Error" className="product-image" />
          <div className="product-details">
            <h2 className="product-name">{laptop.pname}</h2>
            <h3 className="product-price">
              <i className="fa fa-rupee"></i> {laptop.pcost}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Laptops;





