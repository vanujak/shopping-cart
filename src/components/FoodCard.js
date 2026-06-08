function FoodCard({ food, addToCart }) {
  return (
    <div className="group w-full bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-2xl">
      <div className="overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          loading="eager"
          decoding="async"
          className="w-full h-48 object-cover will-change-transform group-hover:scale-105"
        />
      </div>

      <div className="p-4">
        <h2 className="text-xl font-bold group-hover:text-orange-500">
          {food.name}
        </h2>

        <p className="text-gray-500">{food.category}</p>

        <div className="flex justify-between items-center mt-4">
          <h3 className="text-orange-500 font-bold">Rs. {food.price}</h3>

          <button
            onClick={() => addToCart(food)}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
export default FoodCard;
