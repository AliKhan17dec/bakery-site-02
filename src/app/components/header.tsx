"use client"
// components/Header.tsx
import { useState } from 'react';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className=" bg-[#fbe7e7]  shadow-lg ">
      <div className="container mx-auto md:px-4 md:py-1 bg-pink-50 md:rounded-b-3xl">
        <div className="flex justify-between h-16 max-md:px-5">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-[#6e2c91] font-bold text-4xl font-dancing">Bakery</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-lg font-sans">
            <a href="#" className="text-gray-700 hover:text-[#6e2c91]">Home</a>
            <a href="#" className="text-gray-700 hover:text-[#6e2c91]">Shop</a>
            <a href="#" className="text-gray-700 hover:text-[#6e2c91]">Services</a>
            <a href="#" className="text-gray-700 hover:text-[#6e2c91]">Blog</a>
          </nav>

          {/* Right side - Login & Icons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* <a href="#" className="text-gray-700 hover:text-purple-600">Login/Register</a> */}
            <button className="text-gray-700 hover:text-purple-600">
              <FaHeart size={22} />
            </button>
            <button className="text-gray-700 hover:text-purple-600">
              <FaShoppingCart size={22} />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-purple-600 focus:outline-none"
            >
              <svg
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg
                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
          <div className="pt-2 pb-4 space-y-1">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-purple-600">Home</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-purple-600">Shop</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-purple-600">Services</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-purple-600">Blog</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-purple-600">Login/Register</a>
            <div className="flex items-center space-x-4 pt-2">
              <button className="text-gray-700 hover:text-purple-600">
                <FaHeart size={20} />
              </button>
              <button className="text-gray-700 hover:text-purple-600">
                <FaShoppingCart size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;