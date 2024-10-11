"use client";
import React from "react";

const data = [
  [
    { src: '/images/2.jpeg', text: "A sleek, user-friendly dev studio website showcasing our expertise, services, and projects, designed to attract and engage clients effectively." },
    { src: "/images/5.jpeg", text: "Developing a dynamic .NET digital marketing website focused on showcasing services, optimizing client engagement, and driving business growth." },
    { src: "/images/4.jpeg", text: "A sleek, user-friendly dev studio website showcasing our expertise, services, and projects, designed to attract and engage clients effectively." },
  ],
  [
    { src: "/images/3.jpeg", text: "This app offers users seamless trip planning, personalized itineraries, real-time navigation, booking options, and destination insights for stress-free travel." },
    { src: "/images/6.jpeg", text: "The food mobile app provides users with personalized meal recommendations, easy ordering, delivery tracking, and nutritional information for a convenient dining experience." },
    { src: "/images/7.jpeg", text: "A sleek, user-friendly dev studio website showcasing our expertise, services, and projects, designed to attract and engage clients effectively." },
  ],
  [
    { src: "/images/8.jpeg", text: "This app offers users seamless trip planning, personalized itineraries, real-time navigation, booking options, and destination insights for stress-free travel." },
    { src: "/images/9.jpeg", text: "Developing a dynamic .NET digital marketing website focused on showcasing services, optimizing client engagement, and driving business growth." },
    { src: "/images/10.jpeg", text: "A sleek, user-friendly dev studio website showcasing our expertise, services, and projects, designed to attract and engage clients effectively." },
  ],
  [
    { src: "/images/11.jpeg", text: "A sleek, user-friendly dev studio website showcasing our expertise, services, and projects, designed to attract and engage clients effectively." },
    { src: "/images/12.jpeg", text: "Developing a Travelling  website focused on showcasing services, optimizing client engagement, and driving business growth." },
    { src: "/images/13.jpeg", text: "Developing a dynamic .NET digital marketing website focused on showcasing services, optimizing client engagement, and driving business growth." },
  ],
];

const EventCard = () => {
  return (
    <>
      <div className="p-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#1993B3] p-4 sm:p-7 lg:pr-16 lg:pl-16 shadow-2xl shadow-[#D4F5F5] rounded-3xl ">
          {data.map((column, colIndex) => (
            <div key={colIndex} className="grid gap-4 cursor-pointer">
              {column.map((item, imgIndex) => (
                
                <div key={imgIndex} className="relative group">
                 
                  <img
                    className="h-auto max-w-full rounded-lg"
                    loading="lazy"
                    src={item.src}
                    alt={`image-${colIndex}-${imgIndex}`}
                    
                  />
                  {/* Overlay with text on hover */}
                  <div className="absolute inset-0 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#8CC9D9] bg-opacity-80 rounded-lg">
                    <p className="text-black p-1 text-[2vw] md:text-[0.8vw] font-semibold">{item.text}</p>
                  </div>
                </div>
              ))}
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
