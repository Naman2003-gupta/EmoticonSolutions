"use client";
import React, { useState } from 'react';
import { MdOutlineMessage } from 'react-icons/md';
import { HiMiniCodeBracketSquare } from 'react-icons/hi2';
import { MdOutlineSupportAgent } from 'react-icons/md';
import { LuBellRing } from 'react-icons/lu';
import { IoDocumentTextOutline } from 'react-icons/io5';
import { BsFillBagCheckFill } from 'react-icons/bs';
import { MdOutlineBuild } from 'react-icons/md';
import { FaRegBuilding } from 'react-icons/fa6';

const WhatWeOffer = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const cardData = [
    { id: 1, title: "Location 1", address: "Product Management", icon: <MdOutlineMessage />, color: "text-red-500", shadow: "shadow-[0px_9px_10px_rgba(204,0,0)]" },
    { id: 2, title: "Location 2", address: "Web & Mobile Development", icon: <HiMiniCodeBracketSquare />, color: "text-blue-500", shadow: "shadow-[0px_9px_10px_rgba(204,204,0)]" },
    { id: 3, title: "Location 3", address: "Fast Customer Support", icon: <MdOutlineSupportAgent />, color: "text-green-500", shadow: "shadow-[0px_9px_10px_rgba(128,255,0)]" },
    { id: 4, title: "Location 3", address: "Human Resources", icon: <LuBellRing />, color: "text-yellow-500", shadow: "shadow-[0px_7px_10px_rgba(51,255,153)]" },
    { id: 5, title: "Location 1", address: "Design and Creatives", icon: <IoDocumentTextOutline />, color: "text-purple-500", shadow: "shadow-[0px_9px_10px_rgba(51,153,255)]" },
    { id: 6, title: "Location 2", address: "Marketing and Communication", icon: <FaRegBuilding />, color: "text-pink-500", shadow: "shadow-[0px_9px_10px_rgba(127,0,255)]" },
    { id: 7, title: "Location 3", address: "Business Development", icon: <BsFillBagCheckFill />, color: "text-orange-500", shadow: "shadow-[0px_9px_10px_rgba(255,0,255)]" },
    { id: 8, title: "Location 3", address: "UI & UX Designer", icon: <MdOutlineBuild />, color: "text-teal-500", shadow: "shadow-[0px_9px_10px_rgba(0,153,0)]" }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 lg:p-[6.7rem]">
      {cardData.map((card) => (
        <div
          key={card.id}
          onMouseEnter={() => setHoveredCard(card.id)}
          onMouseLeave={() => setHoveredCard(null)}
          className={`bg-white border rounded-lg p-12 xl:p-16 transition-transform duration-300 
            ${hoveredCard === card.id ? `hover:scale-105 shadow-2xl  ${card.shadow}` : 'shadow-none'}`}
        >
          <div className="flex items-center justify-between">
            <div
              className={`transform transition-transform duration-200 ${
                hoveredCard === card.id ? 'scale-x-[-1]' : ''
              }`}
            >
        
              <p className={`w-6 h-6 text-4xl ${card.color}`}>{card.icon}</p>
            </div>
          </div>
          <p className={`mt-7   font-semibold text-2xl`}>{card.address}</p>
        </div>
      ))}
    </div>
  );
};

export default WhatWeOffer;
