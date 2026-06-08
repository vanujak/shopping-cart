function Navbar({ setShowCart, cartCount }) {
  return (
    <nav className="fixed left-0 top-0 z-50 w-full bg-orange-500 shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          🍽️ Food App
        </h1>

        <button
          aria-label="Open shopping cart"
          onClick={() => setShowCart(true)}
          className="group relative flex h-11 w-11 cursor-pointer items-center justify-center text-3xl text-white transition-all duration-200 hover:scale-110 active:scale-95"
        >
          🛒
          <span
            className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white transition-all duration-200 group-hover:scale-110"
          >
            {cartCount}
          </span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
