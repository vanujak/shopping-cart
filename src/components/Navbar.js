function Navbar({ setShowCart, cartCount }) {
  return (
    <nav className="fixed top-0 left-0 w-full bg-orange-500 shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-3xl font-bold text-white">🍽️ Tasty Bites</h1>

        <button
          onClick={() => setShowCart(true)}
          className="group relative text-3xl text-white transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
        >
          🛒
          <span
            className="
      absolute
      -top-2
      -right-2
      min-w-5
      h-5
      px-1
      bg-red-500
      text-white
      rounded-full
      text-[10px]
      font-bold
      flex
      items-center
      justify-center
      transition-all
      duration-200
      group-hover:scale-110
    "
          >
            {cartCount}
          </span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
