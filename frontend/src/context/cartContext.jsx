import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [lastOrderId, setLastOrderId] = useState(
    localStorage.getItem("lastOrderId") || ""
  );

  const addToCart = (restaurant, item) => {
    if (
      selectedRestaurant &&
      selectedRestaurant._id !== restaurant._id &&
      cart.length > 0
    ) {
      alert("You can order from only one restaurant at a time.");
      return;
    }

    setSelectedRestaurant(restaurant);

    setCart((prev) => {
      const existing = prev.find((x) => x.name === item.name);
      if (existing) {
        return prev.map((x) =>
          x.name === item.name ? { ...x, quantity: x.quantity + 1 } : x
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const increaseQty = (name) => {
    setCart((prev) =>
      prev.map((x) => (x.name === name ? { ...x, quantity: x.quantity + 1 } : x))
    );
  };

  const decreaseQty = (name) => {
    setCart((prev) => {
      const updated = prev
        .map((x) =>
          x.name === name ? { ...x, quantity: Math.max(0, x.quantity - 1) } : x
        )
        .filter((x) => x.quantity > 0);

      if (updated.length === 0) {
        setSelectedRestaurant(null);
      }

      return updated;
    });
  };

  const removeFromCart = (name) => {
    setCart((prev) => {
      const updated = prev.filter((x) => x.name !== name);

      if (updated.length === 0) {
        setSelectedRestaurant(null);
      }

      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    setSelectedRestaurant(null);
  };

  const totalAmount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        selectedRestaurant,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        totalAmount,
        lastOrderId,
        setLastOrderId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}