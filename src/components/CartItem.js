function CartItem({ item, increaseQuantity, decreaseQuantity, removeItem }) {
  return (
    <div className="flex gap-3 rounded-lg border p-3 sm:gap-4">
      <img
        src={item.image}
        alt={item.name}
        width={80}
        height={80}
        loading="eager"
        decoding="async"
        className="h-20 w-20 shrink-0 rounded-lg bg-gray-100 object-cover"
        onError={(e) => {
          e.currentTarget.src = "/fallback-food.png";
        }}
      />

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-bold">{item.name}</h3>

        <p className="text-orange-500 font-semibold">Rs. {item.price}</p>

        <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            onClick={() => decreaseQuantity(item.id)}
            className="flex h-9 w-9 items-center justify-center rounded bg-gray-200 text-lg font-semibold"
          >
            -
          </button>

          <span className="min-w-6 text-center font-bold">{item.quantity}</span>

          <button
            onClick={() => increaseQuantity(item.id)}
            className="flex h-9 w-9 items-center justify-center rounded bg-gray-200 text-lg font-semibold"
          >
            +
          </button>

          <button
            onClick={() => removeItem(item.id)}
            className="ml-auto min-h-9 rounded bg-red-500 px-3 py-1 text-sm font-semibold text-white"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
