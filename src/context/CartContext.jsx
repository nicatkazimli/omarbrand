import { createContext, useContext, useState, useEffect } from "react";
import { useRegion } from "./RegionContext";

const CartContext = createContext();
const CART_STORAGE_KEY = "verno_menswear_cart";

export function CartProvider({ children }) {
  const { region, getPrice } = useRegion();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch {
      // storage ignore
    }
  }, []);

  const addToCart = (product, size = "M") => {
    const maxStock = product.stock?.[region] ?? 0;
    if (maxStock <= 0) return;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === size
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        const currentQty = updated[existingIndex].quantity;
        if (currentQty < maxStock) {
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: currentQty + 1,
          };
        }
        return updated;
      }

      return [
        ...prev,
        {
          id: product.id,
          sku: product.sku,
          names: product.names,
          prices: product.prices,
          stock: product.stock,
          image: product.image,
          size,
          quantity: 1,
        },
      ];
    });
  };

  const updateQuantity = (id, size, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id && item.size === size) {
            const maxStock = item.stock?.[region] ?? 99;
            const nextQty = Math.min(Math.max(0, item.quantity + delta), maxStock);
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id, size) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch {
      // storage ignore
    }
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cartItems.reduce((sum, item) => {
    const unitPrice = getPrice(item.prices);
    return sum + unitPrice * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return ctx;
}