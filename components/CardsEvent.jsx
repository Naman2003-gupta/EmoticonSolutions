"use client";
import React, { useState, useRef } from "react";

const images = [
  [
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-1.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-2.jpg",
  ],
  [
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-3.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-4.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-5.jpg",
  ],
  [
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-6.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-7.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-8.jpg",
  ],
  [
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-9.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-10.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-11.jpg",
  ],
];

const EventCard = () => {
  return (
    <>
      <div className="p-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#5a6383] p-4 sm:p-7 lg:pr-16 lg:pl-16 shadow-2xl shadow-[#D4F5F5] rounded-3xl">
          {images.map((column, colIndex) => (
            <div key={colIndex} className="grid gap-4" data-Aos="fade-in">
              {column.map((image, imgIndex) => {
                return (
                  <div key={imgIndex} className="relative group">
                    <img
                      className="h-auto max-w-full rounded-lg"
                      src={image}
                      alt={`image-${colIndex}-${imgIndex}`}
                    />
                    {/* Overlay with text on hover */}
                    <div className="absolute inset-0 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black bg-opacity-50 rounded-lg">
                      <p className="text-white text-xl font-bold p-2">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
          <div className="col-span-2 md:col-span-4 flex justify-center items-center">
            <button className="p-2 border-2 border-blue-900 hover:border-blue-400 rounded-xl hover:bg-cyan-600 hover:text-white">
              Read More
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EventCard;
