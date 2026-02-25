import { useState } from "react";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import logo from "../assets/logo.svg"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full shadow-md bg-white">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img
            src={logo}
            alt="LinkedTech Logo"
            className="h-8 w-auto"
          />
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-6 font-medium">
          <a href="#" className="hover:text-blue-600">HOME</a>
          <div className="relative group">
            <button className="hover:text-blue-600">ABOUT ▾</button>
            <div className="absolute hidden group-hover:block bg-white shadow-md mt-2 rounded">
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">Team</a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">Company</a>
            </div>
          </div>
          <div className="relative group">
            <button className="hover:text-blue-600">PRODUCT ▾</button>
            <div className="absolute hidden group-hover:block bg-white shadow-md mt-2 rounded">
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">New</a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">Popular</a>
            </div>
          </div>
          <a href="#" className="hover:text-blue-600">BLOG</a>
          <a href="#" className="hover:text-blue-600">SHOP</a>
          <a href="#" className="hover:text-blue-600">CONTACT US</a>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-4">
          <FaSearch className="cursor-pointer hover:text-blue-600" />
          <div className="relative">
            <FaShoppingCart className="cursor-pointer hover:text-blue-600" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
              0
            </span>
          </div>
          <FaUser className="cursor-pointer hover:text-blue-600" />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-2">
          <a href="#" className="block hover:text-blue-600">HOME</a>
          <a href="#" className="block hover:text-blue-600">ABOUT</a>
          <a href="#" className="block hover:text-blue-600">PRODUCT</a>
          <a href="#" className="block hover:text-blue-600">BLOG</a>
          <a href="#" className="block hover:text-blue-600">SHOP</a>
          <a href="#" className="block hover:text-blue-600">CONTACT US</a>
        </div>
      )}
    </header>
  );
}

