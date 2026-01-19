import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";

/* Convert buffer to base64 safely */
const bufferToBase64 = (buffer) =>
  btoa(
    new Uint8Array(buffer).reduce(
      (data, byte) => data + String.fromCharCode(byte),
      ""
    )
  );

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch cart from backend
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get("http://localhost:3000/user/cart", {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        });

        // Remove broken cart items (product deleted)
        const cleanCart = (res.data.cart || []).filter(
          (item) => item.productId
        );

        setCartItems(cleanCart);
      } catch (err) {
        console.error("FETCH CART ERROR 👉", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // 🔹 Price calculations (SAFE)
  const totalMRP = cartItems.reduce((sum, item) => {
    if (!item.productId) return sum;
    return sum + item.productId.price * item.quantity;
  }, 0);

  const totalDiscount = cartItems.reduce((sum, item) => {
    if (!item.productId) return sum;
    return (
      sum +
      (item.productId.price * item.productId.discount) / 100 *
        item.quantity
    );
  }, 0);

  const finalAmount = totalMRP - totalDiscount;

  return (
    <>
      <Header />

      <div className="bg-[#f7f2f2] min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT - CART ITEMS */}
          <div className="lg:col-span-2 space-y-6">
            <h1 className="text-xl font-semibold">
              Shopping Bag ({cartItems.length} Items)
            </h1>

            {loading ? (
              <p>Loading cart...</p>
            ) : cartItems.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              cartItems.map((item) => {
                const product = item.productId;
                if (!product) return null; // extra safety

                const imageBase64 = product.image?.data
                  ? `data:image/jpeg;base64,${bufferToBase64(
                      product.image.data
                    )}`
                  : "";

                const discountedPrice =
                  product.price -
                  (product.price * product.discount) / 100;

                return (
                  <div
                    key={product._id}
                    className="bg-white rounded-lg p-4 flex gap-4"
                  >
                    <img
                      src={imageBase64}
                      alt={product.name}
                      className="w-24 h-28 object-cover rounded"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold">
                        Admin Collection
                      </h3>
                      <p className="text-sm text-gray-500">
                        {product.name}
                      </p>

                      <div className="flex gap-4 mt-2 text-sm">
                        <span className="bg-gray-100 px-2 py-1 rounded">
                          Qty: {item.quantity}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <span className="font-semibold">
                          ₹
                          {product.discount > 0
                            ? discountedPrice
                            : product.price}
                        </span>

                        {product.discount > 0 && (
                          <>
                            <span className="line-through text-gray-400">
                              ₹{product.price}
                            </span>
                            <span className="text-pink-500 text-sm">
                              ({product.discount}% OFF)
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* RIGHT - PRICE DETAILS */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-4 text-sm space-y-3">
              <h3 className="font-semibold">
                PRICE DETAILS ({cartItems.length} ITEMS)
              </h3>

              <div className="flex justify-between">
                <span>Total MRP</span>
                <span>₹{totalMRP}</span>
              </div>

              <div className="flex justify-between text-green-600">
                <span>Discount on MRP</span>
                <span>-₹{totalDiscount}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="text-green-600">FREE</span>
              </div>

              <hr />

              <div className="flex justify-between font-semibold text-base">
                <span>Total Amount</span>
                <span>₹{finalAmount}</span>
              </div>

              <button className="w-full mt-4 bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600">
                PLACE ORDER
              </button>
            </div>

            <div className="flex justify-between text-xs text-gray-500 text-center">
              <span>🔒 100% Secure</span>
              <span>🚚 Fast Delivery</span>
              <span>↩ Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;