import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();

  const wishlist = isInWishlist(product.id);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300">

      {/* IMAGE */}

      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden">

          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-[420px] object-cover group-hover:scale-105 transition duration-700"
          />

          {/* BADGE */}

          {product.badge && (
            <span className="absolute top-4 left-4 bg-[#9b3d5c] text-white text-xs tracking-wider px-3 py-2 rounded-full">
              {product.badge}
            </span>
          )}

          {/* WISHLIST */}

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();

              if (wishlist) {
                removeFromWishlist(product.id);
              } else {
                addToWishlist(product);
              }
            }}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-110 transition"
          >
            <Heart
              size={20}
              className={
                wishlist
                  ? "fill-[#9b3d5c] text-[#9b3d5c]"
                  : "text-gray-600"
              }
            />
          </button>

        </div>
      </Link>


      {/* PRODUCT INFO */}

      <div className="p-5">

        <p className="text-xs tracking-widest uppercase text-[#9b3d5c]">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="mt-2 font-serif text-xl text-[#332525] hover:text-[#9b3d5c] transition line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* EXTRA DETAILS */}

        {product.sareeLength && (
          <p className="mt-2 text-xs text-gray-500">
            Saree: {product.sareeLength} · Blouse: {product.blouseLength}
          </p>
        )}

        {/* PRICE + CART */}

        <div className="mt-4 flex items-center justify-between gap-3">

          <p className="text-lg font-semibold text-[#332525]">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="bg-[#9b3d5c] text-white px-4 py-2 rounded-full text-sm hover:bg-[#7b2949] transition whitespace-nowrap"
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;