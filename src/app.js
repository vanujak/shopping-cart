import React from "react";
import ReactDOM from "react-dom/client";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import FoodCard from "./components/FoodCard";
import Cart from "./components/Cart";
import "./styles.css";
import foods from "./data/data";

function App() {
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (food) => {
    const exist = cart.find((item) => item.id === food.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      );
    } else {
      setCart([...cart, { ...food, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };
  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 pt-16 sm:pt-20">
      <Navbar setShowCart={setShowCart} cartCount={cart.length} />

      <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8">
        <h2 className="mb-5 border-l-4 border-orange-500 pl-3 text-2xl font-bold text-gray-800 sm:mb-8 sm:pl-4 sm:text-3xl">
          Our Menu
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-8">
          {foods.map((food) => (
            <FoodCard key={food.id} food={food} addToCart={addToCart} />
          ))}
        </div>
      </main>

      {showCart && (
        <Cart
          cart={cart}
          setShowCart={setShowCart}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          removeItem={removeItem}
          clearCart={clearCart}
        />
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
