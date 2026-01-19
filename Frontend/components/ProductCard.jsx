import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("userToken");

  const hasDiscount = Number(product.discount) > 0;
  const [inCart, setInCart] = useState(false);

  /* -------------------------------
     CHECK IF PRODUCT IS IN CART
  --------------------------------*/
  useEffect(() => {
    const checkInCart = async () => {
      if (!token || !product?._id) return;

      try {
        const res = await axios.get(
          "http://localhost:3000/user/cart",
          {
            headers: { token },
          }
        );

        const cart = res.data.cart || [];

        const exists = cart.some(
          (item) => item.productId?._id === product._id
        );

        setInCart(exists);
      } catch (err) {
        console.error("CHECK CART ERROR 👉", err);
      }
    };

    checkInCart();
  }, [product._id, token]);

  /* -------------------------------
     ADD TO CART HANDLER
  --------------------------------*/
  const handleAddToCart = async () => {
    if (!token) {
      navigate("/user/signin");
      return;
    }

    if (inCart) {
      navigate("/cart");
      return;
    }

    try {
      await axios.post(
        `http://localhost:3000/user/cart/${product._id}`,
        {},
        {
          headers: { token },
        }
      );

      setInCart(true);
    } catch (error) {
      console.error("❌ Add to cart failed:", error);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-3 flex flex-col">
      
      {/* IMAGE + BADGES */}
      <div className="relative">
        {hasDiscount && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
            {product.discount}% OFF
          </span>
        )}

        <button className="absolute top-2 right-2 bg-white rounded-full p-1 shadow">
          ❤️
        </button>

        <img
          src={product.image}
          alt={product.title}
          className="w-full h-64 object-cover rounded-lg"
        />
      </div>

      {/* CONTENT */}
      <div className="mt-3 flex-grow">
        <p className="text-xs text-gray-400 uppercase">
          {product.collection}
        </p>

        <h3 className="font-medium text-sm mt-1">
          {product.title}
        </h3>

        {/* PRICE SECTION */}
        <div className="flex items-center gap-2 mt-1">
          <span className="font-semibold text-gray-900">
            ${product.price}
          </span>

          {hasDiscount && (
            <span className="text-gray-400 line-through text-sm">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>

      {/* ACTION BUTTON */}
      <button
        onClick={handleAddToCart}
        className={`mt-4 text-white text-sm font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition
          ${inCart ? "bg-[#492828]" : "bg-[#89986D] hover:bg-[#492828]"}`}
      >
        {inCart ? "🛍 Go to Cart" : "🛒 Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;