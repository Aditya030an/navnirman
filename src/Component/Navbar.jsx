

import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from "./photo/logo1.png"

function Navbar() {
  // State to handle menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to handle menu toggle
  const handleMenuToggle = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  // Function to close menu when a link is clicked
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-20 bg-transparent backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between py-2 px-4">
          {/* Logo */}
          <Link to="/" onClick={closeMenu}>
            <img 
              src={logo} 
              alt="Logo" 
              className="h-12 w-auto cursor-pointer transition-all duration-300 transform hover:scale-110"
            />
          </Link>

          {/* Menu Icon */}
          <div id="menu" className="relative">
            <button
              className="text-black p-2 rounded-full hover:bg-gray-200"
              onClick={handleMenuToggle}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 font-[tinos] bg-white rounded-lg shadow-lg text-gray-800">
                <ul className="py-2">
                  <li>
                    <Link to="/" className="block px-4 py-2 hover:bg-gray-100" onClick={closeMenu}>
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/Career"  className="block px-4 py-2 hover:bg-gray-100" onClick={closeMenu}>
                      Architecture Consultancy
                    </Link>
                  </li>
                  <li>
                    <Link to="/Turnkey" className="block px-4 py-2 hover:bg-gray-100" onClick={closeMenu}>
                    Turnkey Construction
                    </Link>
                  </li>
                  <li>
                    <Link to="/Interior" className="block px-4 py-2 hover:bg-gray-100" onClick={closeMenu}>
                    Interior Design
                    </Link>
                  </li>
                  <li>
                    <Link to="/About" className="block px-4 py-2 hover:bg-gray-100" onClick={closeMenu}>
                      About
                    </Link>
                  </li>
                  {/* <li>
                    <Link to="/Contact" className="block px-4 py-2 hover:bg-gray-100" onClick={closeMenu}>
                      Contact-us
                    </Link>
                  </li> */}
                </ul>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;