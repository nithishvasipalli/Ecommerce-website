import axios from "axios";
import "./Products.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Headphones = () => {
  const [headphones, setHeadphones] = useState([]);
  const navigate = useNavigate();

  const get_headphones = async () => {
    const { data } = await axios.get(`http://localhost:8000/headphones`);
    setHeadphones(data);
  };

  useEffect(() => {
    get_headphones();
  }, []);

  const detailed_product = (product) => {
    navigate("/detailed", { state: product });
  };

  return (
    <div className="products-grid">
      {headphones.map((headphone, index) => (
        <div
          key={index}
          className="product-card"
          onClick={() => detailed_product(headphone)}
        >
          <img src={headphone.pimage} alt="Error" className="product-image" />
          <div className="product-details">
            <h2 className="product-name">{headphone.pname}</h2>
            <h3 className="product-price">
              <i className="fa fa-rupee"></i> {headphone.pcost}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Headphones;







