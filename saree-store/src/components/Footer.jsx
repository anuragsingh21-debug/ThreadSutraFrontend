import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#332525] text-white">

      {/* Footer Main */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>

            <Link
              to="/"
              className="font-serif text-3xl tracking-[0.2em]"
            >
              SAARÉE
            </Link>

            <p className="mt-5 text-gray-300 leading-relaxed max-w-sm">
              Timeless elegance, woven into every thread.
              Discover sarees crafted for moments that matter.
            </p>

            {/* Social */}
            <div className="flex gap-4 mt-6">

              <span className="text-sm text-gray-300 hover:text-white cursor-pointer transition">
                Instagram
              </span>

              <span className="text-sm text-gray-300 hover:text-white cursor-pointer transition">
                Facebook
              </span>

              <span className="text-sm text-gray-300 hover:text-white cursor-pointer transition">
                Pinterest
              </span>

            </div>

          </div>


          {/* Shop */}
          <div>

            <h3 className="font-serif text-xl mb-6">
              Shop
            </h3>

            <div className="flex flex-col gap-4">

              <Link
                to="/shop"
                className="text-gray-300 hover:text-white transition"
              >
                All Sarees
              </Link>

              <Link
                to="/shop?category=Silk%20Saree"
                className="text-gray-300 hover:text-white transition"
              >
                Silk Sarees
              </Link>

              <Link
                to="/shop?category=Banarasi"
                className="text-gray-300 hover:text-white transition"
              >
                Banarasi
              </Link>

              <Link
                to="/shop?category=Designer"
                className="text-gray-300 hover:text-white transition"
              >
                Designer Sarees
              </Link>

            </div>

          </div>


          {/* Help */}
          <div>

            <h3 className="font-serif text-xl mb-6">
              Help
            </h3>

            <div className="flex flex-col gap-4">

              <Link
                to="/contact"
                className="text-gray-300 hover:text-white transition"
              >
                Contact Us
              </Link>

              <Link
                to="/shipping"
                className="text-gray-300 hover:text-white transition"
              >
                Shipping
              </Link>

              <Link
                to="/returns"
                className="text-gray-300 hover:text-white transition"
              >
                Returns
              </Link>

              <Link
                to="/faq"
                className="text-gray-300 hover:text-white transition"
              >
                FAQs
              </Link>

            </div>

          </div>


          {/* Account */}
          <div>

            <h3 className="font-serif text-xl mb-6">
              Account
            </h3>

            <div className="flex flex-col gap-4">

              <Link
                to="/login"
                className="text-gray-300 hover:text-white transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="text-gray-300 hover:text-white transition"
              >
                Register
              </Link>

              <Link
                to="/orders"
                className="text-gray-300 hover:text-white transition"
              >
                My Orders
              </Link>

              <Link
                to="/wishlist"
                className="text-gray-300 hover:text-white transition"
              >
                Wishlist
              </Link>

            </div>

          </div>

        </div>

      </div>


      {/* Bottom */}
      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">

            <p>
              © 2026 SAARÉE. All rights reserved.
            </p>

            <div className="flex gap-6">

              <Link
                to="/privacy"
                className="hover:text-white transition"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                className="hover:text-white transition"
              >
                Terms & Conditions
              </Link>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;