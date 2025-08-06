import axios from "axios";
import "./Products.css"; // Reusing the same CSS for all products
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Mobiles = () => {
  const [mobiles, setMobiles] = useState([]);
  const navigate = useNavigate();

  const get_Mobiles = async () => {
    const { data } = await axios.get(`http://localhost:8000/mobiles`);
    setMobiles(data);
  };

  useEffect(() => {
    get_Mobiles();
  }, []);

  const detailed_product = (product) => {
    navigate("/detailed", { state: product });
  };

  return (
    <div className="products-grid">
      {mobiles.map((mobile, index) => (
        <div
          key={index}
          className="product-card"
          onClick={() => detailed_product(mobile)}
        >
          <img src={mobile.pimage} alt="Error" className="product-image" />
          <div className="product-details">
            <h2 className="product-name">{mobile.pname}</h2>
            <h3 className="product-price">
              <i className="fa fa-rupee"></i> {mobile.pcost}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Mobiles;







