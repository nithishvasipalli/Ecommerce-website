import React from "react";
import { useCart } from "../context/CartContext";
import "./InvoicePage.css";

const InvoicePage = () => {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.pcost * item.quantity,
    0
  );

  const handlePayment = async () => {
    const options = {
        key: "rzp_live_0CAWJFt3q8oaUX", // Replace with your Razorpay Key ID
        amount: totalAmount * 100, // in paisa
        currency: "INR",
        name: "ExcelR",
        description: "Product Purchase",
        image: "https://your-logo-url.com/logo.png", // optional
        handler: function (response) {
            alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
            // ✅ You can clear the cart or save order in DB here
        },
        prefill: {
            name: "ExcelR",
            email: "hr@email.com",
            contact: "9999999999"
        },
        theme: {
            color: "#3399cc"
        }
    };
        const rzp = new window.Razorpay(options);
        rzp.open();
    };

  return (
    <div className="invoice-container">
      <h2>🧾 Invoice Summary</h2>

      {cartItems.length === 0 ? (
        <p className="empty-message">🛒 Your cart is empty. Add some products!</p>
      ) : (
        <>
          <table className="invoice-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Subtotal</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.pname}</td>
                  <td>₹{item.pcost}</td>
                  <td>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.pid, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.pid, item.quantity + 1)}
                    >
                      +
                    </button>
                  </td>
                  <td>₹{item.pcost * item.quantity}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => removeFromCart(item.pid)}
                    >
                      <i className="fa fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
              <tr>
                <td colSpan="4" className="total-label">Grand Total</td>
                <td className="total-amount">₹{totalAmount}</td>
                <td></td>
              </tr>
            </tbody>
          </table>

          <div className="pay-now-container">
            <button className="pay-now-button" onClick={handlePayment}>💳 Pay Now</button>
          </div>
        </>
      )}
    </div>
  );
};

export default InvoicePage;











