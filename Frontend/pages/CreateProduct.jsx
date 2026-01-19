import React, { useState } from "react";
import axios from "axios";

const CreateProduct = () => {
  const [image, setImage] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [panelColor, setPanelColor] = useState("#ffffff");
  const [textColor, setTextColor] = useState("#000000");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
  if (!image) {
    alert("Image is required");
    return;
  }

  try {
    setLoading(true);

    const formData = new FormData();
    formData.append("image", image);
    formData.append("name", name);
    formData.append("price", price);
    formData.append("discount", discount);
    formData.append("bgColor", bgColor);
    formData.append("panelColor", panelColor);
    formData.append("textColor", textColor);

    const res = await axios.post(
      "http://localhost:3000/product/create",
      formData,
      {
        headers: {
          token: localStorage.getItem("ownerToken")
        }
      }
    );

    alert(res.data.msg);
    console.log(res.data.product);

  } catch (err) {
    alert(err.response?.data?.msg || "Product creation failed");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="bg-[#faf5f5] min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Create New Product</h1>
            <p className="text-gray-500 text-sm">
              Set up your new product details and media.
            </p>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-pink-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-pink-600"
          >
            {loading ? "Publishing..." : "Publish Product"}
          </button>
        </div>

        {/* Image Upload */}
        <div className="bg-white rounded-xl p-6 border mb-6">
          <h3 className="font-semibold mb-4">Product Images</h3>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="block"
          />
        </div>

        {/* Basic Info */}
        <div className="bg-white rounded-xl p-6 border mb-6 space-y-4">
          <div>
            <label className="text-sm font-medium">Product Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 mt-1"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Discount</label>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />
            </div>
          </div>
        </div>

        {/* Colors */}
        {/* <div className="bg-white rounded-xl p-6 border">
          <h3 className="font-semibold mb-4">Colors</h3>

          <div className="grid grid-cols-3 gap-4">
            <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
            <input type="color" value={panelColor} onChange={(e) => setPanelColor(e.target.value)} />
            <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} />
          </div>
        </div> */}

      </div>
    </div>
  );
};

export default CreateProduct;
