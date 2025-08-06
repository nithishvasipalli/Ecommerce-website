import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Add to cart
  const addToCart = (product) => {
    const exists = cartItems.find((item) => item.pid === product.pid);
    if (exists) {
      setCartItems((prev) =>
        prev.map((item) =>
          item.pid === product.pid
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        )
      );
    } else {
      setCartItems((prev) => [...prev, product]);
    }
  };

  // Update quantity (used in + / − buttons)
  const updateQuantity = (pid, newQty) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.pid === pid ? { ...item, quantity: Math.max(1, newQty) } : item
      )
    );
  };

  // Remove item from cart (used in delete 🗑️ button)
  const removeFromCart = (pid) => {
    setCartItems((prev) => prev.filter((item) => item.pid !== pid));
  };

  // Optional: for showing cart badge or total count
  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        cartItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use cart
export const useCart = () => useContext(CartContext);

