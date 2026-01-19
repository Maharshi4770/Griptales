const Checkout = () => {
  return (
    <div className="bg-[#f8f2f2] min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-6">

        {/* Breadcrumb */}
        <p className="text-sm text-gray-400 mb-4">
          Bag / Address / <span className="text-black">Payment</span>
        </p>

        <h1 className="text-2xl font-semibold mb-1">
          Secure Checkout
        </h1>
        <p className="text-gray-500 mb-6">
          Choose your preferred payment method and complete your purchase
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT SECTION */}
          <div className="lg:col-span-2 space-y-6">

            {/* Address */}
            <div className="bg-white rounded-lg p-5 border">
              <div className="flex justify-between mb-3">
                <h3 className="font-semibold">Delivery Address</h3>
                <button className="text-pink-500 text-sm font-medium">
                  CHANGE
                </button>
              </div>

              <div className="text-sm text-gray-600">
                <p className="font-medium text-black">John Doe <span className="text-xs bg-gray-100 px-2 py-1 rounded ml-2">HOME</span></p>
                <p>123, Maple Street, Manhattan</p>
                <p>New York, NY 10001</p>
                <p className="mt-1">Mobile: +1 234 567 8901</p>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-4">
              <h3 className="font-semibold">Select Payment Method</h3>

              {/* UPI */}
              <div className="bg-white border-2 border-pink-500 rounded-lg p-4 flex items-center gap-3">
                <input type="radio" checked readOnly />
                <div className="flex-1">
                  <p className="font-medium">Google Pay / UPI</p>
                  <p className="text-sm text-gray-500">
                    Pay directly from your bank account
                  </p>
                </div>
                <span>📱</span>
              </div>

              {/* Card */}
              <div className="bg-white border rounded-lg p-4 flex items-center gap-3">
                <input type="radio" />
                <div className="flex-1">
                  <p className="font-medium">Credit / Debit Card</p>
                  <p className="text-sm text-gray-500">
                    All major cards supported
                  </p>
                </div>
                <span>💳</span>
              </div>

              {/* COD */}
              <div className="bg-white border rounded-lg p-4 flex items-center gap-3">
                <input type="radio" />
                <div className="flex-1">
                  <p className="font-medium">Cash on Delivery</p>
                  <p className="text-sm text-gray-500">
                    Pay when your order arrives
                  </p>
                </div>
                <span>💵</span>
              </div>
            </div>

            {/* Trust Icons */}
            <div className="flex gap-8 text-xs text-gray-500 pt-4">
              <span>✔ Authentic Products</span>
              <span>🔒 SSL Encrypted</span>
              <span>🌱 Eco-Friendly Pack</span>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="space-y-6">

            {/* Order Summary */}
            <div className="bg-white rounded-lg p-5 border">
              <h3 className="font-semibold mb-4">ORDER SUMMARY</h3>

              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
                    className="w-12 h-16 rounded object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">Premium Cotton Tee</p>
                    <p className="text-gray-500">Qty: 1 • Size: M</p>
                  </div>
                  <p>$45.00</p>
                </div>

                <div className="flex gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1542272604-787c3835535d"
                    className="w-12 h-16 rounded object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">Tailored Chinos</p>
                    <p className="text-gray-500">Qty: 1 • Size: 32</p>
                  </div>
                  <p>$89.00</p>
                </div>

                <hr />

                <div className="flex justify-between">
                  <span>Subtotal (2 items)</span>
                  <span>$134.00</span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600">FREE</span>
                </div>

                <div className="flex justify-between text-red-500">
                  <span>Discount Code</span>
                  <span>- $15.00</span>
                </div>

                <hr />

                <div className="flex justify-between font-semibold text-lg">
                  <span>Total Amount</span>
                  <span className="text-pink-500">$119.00</span>
                </div>

                <button className="w-full mt-4 bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600">
                  PAY NOW →
                </button>

                <p className="text-xs text-gray-400 text-center mt-2">
                  By clicking "Pay Now", you agree to our
                  <span className="text-pink-500 cursor-pointer"> Terms & Conditions</span>
                </p>
              </div>
            </div>

            {/* Coupon */}
            <div className="bg-white rounded-lg p-4 border flex justify-between items-center">
              <div>
                <p className="font-medium text-sm">Apply Coupon</p>
                <p className="text-xs text-gray-500">
                  Save up to $20 more on this order
                </p>
              </div>
              <button className="text-pink-500 font-semibold text-sm">
                APPLY
              </button>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-400 mt-12">
          © 2024 FashionStore. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default Checkout;
