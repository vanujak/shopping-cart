function CartItem({ item, increaseQuantity, decreaseQuantity, removeItem }) {
  return (
    <div className="flex gap-4 border rounded-lg p-3">
      <img
        src={item.image}
        alt={item.name}
        width={80}
        height={80}
        loading="eager"
        decoding="async"
        className="w-20 h-20 object-cover rounded-lg bg-gray-100"
        onError={(e) => {
          e.currentTarget.src = "/fallback-food.png";
        }}
      />

      <div className="flex-1">
        <h3 className="font-bold">{item.name}</h3>

        <p className="text-orange-500 font-semibold">Rs. {item.price}</p>

        <div className="flex items-center gap-3 mt-3">
          <button
            onClick={() => decreaseQuantity(item.id)}
            className="bg-gray-200 px-3 rounded"
          >
            -
          </button>

          <span className="font-bold">{item.quantity}</span>

          <button
            onClick={() => increaseQuantity(item.id)}
            className="bg-gray-200 px-3 rounded"
          >
            +
          </button>

          <button
            onClick={() => removeItem(item.id)}
            className="ml-auto bg-red-500 text-white px-3 py-1 rounded"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
