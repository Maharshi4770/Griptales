const Footer = () => {
  return (
    <footer className="bg-[#fcfcfa] border-t">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm text-gray-600">
        
        {/* Customer Service */}
        <div>
          <h3 className="font-semibold text-black mb-4">CUSTOMER SERVICE</h3>
          <ul className="space-y-2">
            <li className="hover:text-black cursor-pointer">Contact Us</li>
            <li className="hover:text-black cursor-pointer">Track Order</li>
            <li className="hover:text-black cursor-pointer">Returns & Exchanges</li>
            <li className="hover:text-black cursor-pointer">Shipping Info</li>
          </ul>
        </div>

        {/* About Us */}
        <div>
          <h3 className="font-semibold text-black mb-4">ABOUT US</h3>
          <ul className="space-y-2">
            <li className="hover:text-black cursor-pointer">Our Story</li>
            <li className="hover:text-black cursor-pointer">Careers</li>
            <li className="hover:text-black cursor-pointer">Sustainability</li>
            <li className="hover:text-black cursor-pointer">Press</li>
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h3 className="font-semibold text-black mb-4">CONNECT</h3>
          <ul className="space-y-2">
            <li className="hover:text-black cursor-pointer">Instagram</li>
            <li className="hover:text-black cursor-pointer">Twitter</li>
            <li className="hover:text-black cursor-pointer">Pinterest</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-black mb-4">NEWSLETTER</h3>
          <p className="mb-4">
            Be the first to know about new arrivals and exclusive offers.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none"
            />
            <button className="bg-[#89986D] text-white px-5 py-2 rounded-lg font-medium hover:bg-pink-600">
              JOIN
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© 2024 LUXE E-Commerce. All rights reserved.</p>

          <div className="flex gap-4">
            <span className="hover:text-black cursor-pointer">Privacy Policy</span>
            <span className="hover:text-black cursor-pointer">Terms of Use</span>
            <span className="hover:text-black cursor-pointer">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
