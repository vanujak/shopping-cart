function FoodCard({ food, addToCart }) {
  return (
    <div className="group w-full cursor-pointer overflow-hidden rounded-lg bg-white shadow-md transition duration-200 hover:-translate-y-1 hover:shadow-xl">
      <div className="overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          loading="eager"
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition duration-300 will-change-transform group-hover:scale-105 sm:aspect-auto sm:h-48"
        />
      </div>

      <div className="p-4 sm:p-5">
        <h2 className="text-lg font-bold leading-tight group-hover:text-orange-500 sm:text-xl">
          {food.name}
        </h2>

        <p className="mt-1 text-sm text-gray-500 sm:text-base">
          {food.category}
        </p>

        <div className="mt-4 flex flex-col gap-3 min-[380px]:flex-row min-[380px]:items-center min-[380px]:justify-between">
          <h3 className="font-bold text-orange-500">Rs. {food.price}</h3>

          <button
            onClick={() => addToCart(food)}
            className="min-h-11 rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white transition hover:bg-orange-600 active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
export default FoodCard;
