"use client";
import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const ExpansionTile = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(prevState => !prevState);
  };

  return (
    <div className="absolute z-100">
      <button
        onClick={toggleOpen}
        className="w-full text-left    focus:outline-none flex justify-between items-center"
      >
       <a>
       {title}
       </a>
        {isOpen ? <FaChevronUp /> : <FaChevronDown />}
      </button>
      {isOpen && (
        <div className="mt-2   shadow-md">
          {children}
        </div>
      )}
    </div>
  );
};

export default ExpansionTile;
