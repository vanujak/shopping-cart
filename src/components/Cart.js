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
        className="fixed inset-0 z-40 bg-black/50"
        onClick={() => setShowCart(false)}
      ></div>

      <aside className="fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-xl sm:w-[28rem]">
        <div className="flex items-center justify-between border-b p-4 sm:p-5">
          <h2 className="text-xl font-bold sm:text-2xl">Shopping Cart</h2>

          <button
            aria-label="Close shopping cart"
            onClick={() => setShowCart(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-xl hover:bg-gray-100 active:scale-95"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-3 sm:space-y-4 sm:p-4">
          {cart.length === 0 ? (
            <p className="py-6 text-center text-gray-500">
              Your cart is empty.
            </p>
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
        <div className="border-t p-4 sm:p-5">
          <div className="mb-4 flex justify-between text-lg font-bold sm:text-xl">
            <span>Total</span>
            <span>Rs. {total}</span>
          </div>

          <button
            onClick={clearCart}
            className="min-h-12 w-full rounded-lg bg-red-500 py-3 font-semibold text-white transition duration-300 hover:bg-red-600"
          >
            Clear Cart
          </button>
        </div>
      </aside>
    </>
  );
}

export default Cart;
