import { createContext, useContext, useState, useMemo } from "react";
import { initialProducts } from "../data/product";
const CartContext = createContext();

export const CartProvider = (props) => {
  const [cart, setCart] = useState([]);
  const products = initialProducts;

  // Add item into cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const exisitingItem = prevCart.find((item) => item.id === product.id);
      if (exisitingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  //remove item from
  const removeFromCart = (productId, removeAll = false) => {
    setCart((prevCart) => {
      const exisitingItem = prevCart.find((item) => item.id === productId);
      if (!exisitingItem) return prevCart;
      if (removeAll || exisitingItem.quantity === 1) {
        return prevCart.filter((item) => item.id !== productId);
      } else {
        return prevCart.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
    });
  };

  //clear whole cart
  const clearCart = () => setCart([]);
  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );
  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );
  console.log("my cart",cart)

  return (
    <>
      <CartContext.Provider
        value={{
          products,
          cart,
          addToCart,
          clearCart,
          cartCount,
          cartTotal,
          removeFromCart,
        }}
      >
        {props.children}
      </CartContext.Provider>
    </>
  );
};
export const useCart = () => useContext(CartContext);
