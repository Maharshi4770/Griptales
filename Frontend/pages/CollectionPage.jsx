import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import Header from "../components/Header";
import Footer from "../components/Footer";

/* Convert buffer to base64 */
const bufferToBase64 = (buffer) =>
  btoa(
    new Uint8Array(buffer).reduce(
      (data, byte) => data + String.fromCharCode(byte),
      ""
    )
  );

const Collection = () => {
  const location = useLocation();
  const isOffersPage = location.pathname === "/offers";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const url = isOffersPage
          ? "http://localhost:3000/product/discount"
          : "http://localhost:3000/shop";

        const res = await axios.get(url);
        setProducts(res.data.products);
      } catch (err) {
        console.error("Failed to fetch products", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [isOffersPage]);

  return (
    <>
      <Header />

      <div className="bg-gray-50 min-h-screen">
        {/* Page Header */}
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-2xl font-semibold">
            {isOffersPage ? "🔥 Special Offers" : "👜 All Products"}
          </h1>
          <p className="text-gray-500 text-sm">
            Found {products.length} items
          </p>
        </div>

        {/* Product Grid */}
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {loading ? (
            <p>Loading products...</p>
          ) : (
            products.map((p) => {
              const imageBase64 = bufferToBase64(p.image.data);

              return (
                <ProductCard
                  key={p._id}
                  product={{
                    _id: p._id, // ✅ ADD THIS LINE
                    title: p.name,
                    collection: isOffersPage
                      ? "Offer Collection"
                      : "Admin Collection",
                    price:
                      p.price - (p.price * p.discount) / 100,
                    originalPrice: p.price,
                    discount: p.discount,
                    image: `data:image/jpeg;base64,${imageBase64}`,
                  }}
                />
              );
            })
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Collection;