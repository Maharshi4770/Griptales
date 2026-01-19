import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Convert MongoDB Buffer image to Base64
  const bufferToBase64 = (buffer) => {
    if (!buffer?.data) return null;

    const bytes = new Uint8Array(buffer.data);
    let binary = "";
    bytes.forEach((b) => (binary += String.fromCharCode(b)));
    return `data:image/jpeg;base64,${window.btoa(binary)}`;
  };

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("ownerToken");

        const res = await axios.get("http://localhost:3000/owner/products", {
          headers: { token },
        });

        setProducts(res.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("ownerToken");

      await axios.delete(
        `http://localhost:3000/owner/product/${productId}`,
        {
          headers: { token },
        }
      );

      // Update UI instantly
      setProducts((prev) =>
        prev.filter((product) => product._id !== productId)
      );
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#faf7f6] font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#EDEDCE] flex flex-col justify-between">
        <div>
          <div className="px-6 py-5 text-2xl font-bold text-black">
            AdminPanel
          </div>

          <nav className="mt-6 space-y-1">
            {[
              "Dashboard",
              "Products",
              "Orders",
              "Customers",
              "Analytics",
              "Discounts",
            ].map((item) => (
              <div
                key={item}
                className={`px-6 py-3 cursor-pointer ${
                  item === "Products"
                    ? "bg-[#89986D] text-white"
                    : "text-black hover:bg-[#89986D]"
                }`}
              >
                {item}
              </div>
            ))}
          </nav>
        </div>

        <div className="px-6 py-4 text-sm text-gray-500">
          Alex Rivera <br />
          <span className="text-xs">Super Admin</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Product Management</h1>

          <button
            onClick={() => navigate("/admin/products/new")}
            className="px-4 py-2 rounded-lg bg-[#89986D] text-white text-sm font-medium hover:opacity-90 transition"
          >
            + Add New Product
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-gray-400 border-b">
              <tr>
                <th className="p-4 text-left">Product</th>
                <th>Price</th>
                <th>Discount</th>
                <th>Final Price</th>
                <th className="text-right pr-6">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-gray-400">
                    Loading products...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-gray-400">
                    No products found
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const finalPrice = product.discount
                    ? Math.round(
                        product.price -
                          (product.price * product.discount) / 100
                      )
                    : product.price;

                  return (
                    <tr key={product._id} className="border-b last:border-none">
                      {/* Product */}
                      <td className="p-4 flex items-center gap-3">
                        <img
                          src={
                            bufferToBase64(product.image) ||
                            "/placeholder.png"
                          }
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover border"
                        />
                        <span className="font-medium">{product.name}</span>
                      </td>

                      {/* Price */}
                      <td>₹{product.price}</td>

                      {/* Discount */}
                      <td>
                        {product.discount ? (
                          <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-600">
                            {product.discount}%
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>

                      {/* Final Price */}
                      <td className="font-semibold">₹{finalPrice}</td>

                      {/* Actions */}
                      <td className="text-right pr-6">
                        <button
                          onClick={() =>
                            navigate(`/admin/products/edit/${product._id}`)
                          }
                          className="mr-3 hover:scale-110 transition"
                        >
                          ✏️
                        </button>

                        <button
                          onClick={() => handleDelete(product._id)}
                          className="text-red-500 hover:scale-110 transition"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default ProductManagement;
