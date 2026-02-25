import footerlogo from "../assets/footer-logo.svg"
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP, FaYoutube, FaGlobe } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Column 1 */}
        <div>
          <a href="#"><img src={footerlogo} alt="" /></a>
          <p className="text-sm mt-[22px]">
            STORE - worldwide fashion store since 1978. <br />
            We sell over 1000+ branded products on our web-site.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-white font-semibold mb-4">INFORMATION</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-400">New Collection</a></li>
            <li><a href="#" className="hover:text-blue-400">About Store</a></li>
            <li><a href="#" className="hover:text-blue-400">Contact Us</a></li>
            <li><a href="#" className="hover:text-blue-400">Latest News</a></li>
            <li><a href="#" className="hover:text-blue-400">Our Sitemap</a></li>
            <li><a href="#" className="hover:text-blue-400">Orders History</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-white font-semibold mb-4">FOOTER MENU</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-400">Instagram profile</a></li>
            <li><a href="#" className="hover:text-blue-400">New Collection</a></li>
            <li><a href="#" className="hover:text-blue-400">Contact Us</a></li>
            <li><a href="#" className="hover:text-blue-400">Latest News</a></li>
            <li><a href="#" className="hover:text-blue-400">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-blue-400">Purchase Theme</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="text-white font-semibold mb-4">ABOUT THE STORE</h3>
          <p className="text-sm">
            STORE - worldwide fashion store since 1978. <br />
            We sell over 1000+ branded products on our web-site.
          </p>
          {/* Social icons */}
          <div className="flex space-x-4 mt-4 text-lg">
            <a href="https://facebook.com" target="_blank" className="hover:text-blue-500"><FaFacebookF /></a>
            <a href="https://twitter.com" target="_blank" className="hover:text-blue-400"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" className="hover:text-pink-500"><FaInstagram /></a>
            <a href="https://pinterest.com" target="_blank" className="hover:text-red-500"><FaPinterestP /></a>
            <a href="https://youtube.com" target="_blank" className="hover:text-red-600"><FaYoutube /></a>
          </div>
          <div className="relative group flex items-center space-x-2 mt-[60px] cursor-pointer hover:text-white">
            <FaGlobe />
            <button className="hover:text-blue-600">English ▼</button>
            <div className="absolute hidden group-hover:block bg-gray-900 shadow-md mt-6 rounded">
              <a href="" className="block px-4 py-2 hover:text-blue-500">Russian</a>
              <a href="" className="block px-4 py-2 hover:text-blue-500">Uzbek</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
