import CartItem from "./CartItem";

function Cart({
  cart,
  setShowCart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart,
}) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50"
        onClick={() => setShowCart(false)}
      ></div>

      <div className="fixed top-0 right-0 h-full w-96 bg-white shadow-xl z-50 flex flex-col">
        <div className="flex justify-between p-5 border-b">
          <h2 className="text-2xl font-bold">Shopping Cart</h2>

          <button onClick={() => setShowCart(false)}>✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeItem={removeItem}
              />
            ))
          )}
        </div>
        <div className="border-t p-5">
          <div className="flex justify-between text-xl font-bold mb-4">
            <span>Total</span>
            <span>Rs. {total}</span>
          </div>

          <button
            onClick={clearCart}
            className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition duration-300 font-semibold"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </>
  );
}

export default Cart;
