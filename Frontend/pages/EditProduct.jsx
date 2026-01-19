import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    discount: "",
    bgColor: "",
    panelColor: "",
    textColor: "",
  });

  // Fetch single product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const token = localStorage.getItem("ownerToken");

        const res = await axios.get(
          `http://localhost:3000/product/${id}`,
          {
            headers: { token },
          }
        );

        const product = res.data.product;

        setFormData({
          name: product.name,
          price: product.price,
          discount: product.discount || 0,
          bgColor: product.bgColor || "",
          panelColor: product.panelColor || "",
          textColor: product.textColor || "",
        });
      } catch (error) {
        console.error("Error fetching product:", error);
        alert("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Input change handler
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("ownerToken");

      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      if (image) {
        data.append("image", image);
      }

      await axios.put(
        `http://localhost:3000/product/${id}`,
        data,
        {
          headers: {
            token,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Product updated successfully");
      navigate("/admin/dashboard");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update product");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading product...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-6">Edit Product</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Product Name"
            className="w-full border p-2 rounded"
            required
          />

          <input
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            className="w-full border p-2 rounded"
            required
          />

          <input
            name="discount"
            type="number"
            value={formData.discount}
            onChange={handleChange}
            placeholder="Discount %"
            className="w-full border p-2 rounded"
          />

          <input
            name="bgColor"
            value={formData.bgColor}
            onChange={handleChange}
            placeholder="Background Color"
            className="w-full border p-2 rounded"
          />

          <input
            name="panelColor"
            value={formData.panelColor}
            onChange={handleChange}
            placeholder="Panel Color"
            className="w-full border p-2 rounded"
          />

          <input
            name="textColor"
            value={formData.textColor}
            onChange={handleChange}
            placeholder="Text Color"
            className="w-full border p-2 rounded"
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="px-4 py-2 bg-[#89986D] text-white rounded"
            >
              Update Product
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
