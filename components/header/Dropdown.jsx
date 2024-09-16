"use client"
import Link from 'next/link';
import React, { useState } from 'react';
import { FaCode, FaMobileAlt, FaPaintBrush, FaSearch, FaPenFancy } from 'react-icons/fa';
const DropDown = () => {
  const [isOpen, setIsOpen] = useState(false);
  let timeoutId;

  // Open the dropdown on hover
  const handleMouseEnter = () => {
    clearTimeout(timeoutId);
    setIsOpen(true);
  };

  // Close the dropdown when the mouse leaves
  const handleMouseLeave = () => {
    timeoutId = setTimeout(()=>{
    setIsOpen(false);
   },500)
  
  };

  return (
    <div className="flex justify-center">
      <div 
        className="relative inline-block"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Button to toggle dropdown */}
        <button
          className="relative z-10 flex items-center bg-gradient-to-r from-[#423f3f] via-[#423f3f] to-[#1993B3] bg-clip-text text-transparent "
        >

      Services
  
          <svg
            className="w-5 h-5 mx-1 text-black"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 15.713L18.01 9.70299L16.597 8.28799L12 12.888L7.40399 8.28799L5.98999 9.70199L12 15.713Z"
              fill="currentColor"
            />
          </svg>
        </button>

        {/* Dropdown menu */}
    

{isOpen && (
  <div className="absolute right-0 z-100 w-56 py-2 mt-2 overflow-hidden bg-white rounded-md shadow-xl">
    {/* Web Development */}
    <Link
      href="/webDevelopment"
      className="zoom-small flex items-center px-4 py-3 text-sm text-gray-600 capitalize transition-colors duration-200 transform  hover-primary"
    >
      <FaCode className="mr-2" />
      Web Development
    </Link>

    {/* App Development */}
    <a
      href="/appDevelopment"
      className="zoom-small flex items-center px-4 py-3 text-sm text-gray-600 capitalize transition-colors duration-200 transform hover-primary"
    >
      <FaMobileAlt className="mr-2" />
      App Development
    </a>

    {/* Graphics */}
    <a
      href="/uiux"
      className="zoom-small flex items-center px-4 py-3 text-sm text-gray-600 capitalize transition-colors duration-200 transform hover-primary"
    >
      <FaPaintBrush className="mr-2" />
      Graphics
    </a>

    {/* SEO */}
    <a
      href="digitalMarketing"
      className="bg-black flex items-center px-4 py-3 text-sm text-gray-600 capitalize transition-colors duration-200 transform hover:bg-black "
    >
      <FaSearch className="mr-2" />
      Digital Marketing
    </a>

    {/* Content Writing */}
    {/* <a
      href="#"
      className="zoom-small flex items-center px-4 py-3 text-sm text-gray-600 capitalize transition-colors duration-200 transform hover:hover-primary"
    >
      <FaPenFancy className="mr-2" />
      Content Writing
    </a> */}
  </div>
)}

      </div>
    </div>
  );
};

export default DropDown;
