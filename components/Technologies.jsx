"use client"; // Ensure this is at the top of the file

import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import Button from './buttons/button';
const Technology = () => {
  const itemsData = [
    { id: 1, title: "Synapse", description: "A powerful tool for managing and analyzing data.", imgSrc1: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/Swift.png", imgSrc2: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png" },
    { id: 2, title: "HyperTribe", description: "Innovative solutions for dynamic environments.", imgSrc1: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png", imgSrc2: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png" },
    { id: 3, title: "Flipbase", description: "Transforming the way you interact with digital content.", imgSrc1: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/Swift.png", imgSrc2: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png" },
    { id: 4, title: "TechNova", description: "Next-generation technology solutions for your business.", imgSrc1: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/Swift.png", imgSrc2: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png" },
    { id: 5, title: "InnovateX", description: "Cutting-edge innovations for modern challenges.", imgSrc1: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png", imgSrc2: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png" },
    { id: 6, title: "CyberFlex", description: "Flexible cyber solutions for today’s digital landscape.", imgSrc1: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/Swift.png", imgSrc2: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png" },
    { id: 7, title: "DataSpin", description: "Revolutionizing data management and analytics.", imgSrc1: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png", imgSrc2: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png" },
    { id: 8, title: "QuantumTech", description: "Harnessing quantum computing for breakthrough solutions.", imgSrc1: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/Swift.png", imgSrc2: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png" },
    { id: 9, title: "Vortex", description: "Innovative solutions for complex problems.", imgSrc1: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png", imgSrc2: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png" },
    { id: 10, title: "CodeStream", description: "Advanced tools for streamlined development.", imgSrc1: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/Swift.png", imgSrc2: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2022/09/objC.png" },
  ];

  const responsive = {
    0: { items: 1 },
    568: { items: 2 },
    1024: { items: 3 },
  };

  // Map through itemsData to create carousel items with a button at the bottom of the card
  const carouselItems = itemsData.map((item) => (
    
    <div className="item bg-black text-white rounded-3xl p- m-2" key={item.id} data-value={item.id}>
      <div className="flex flex-col items-center h-full">
        <img src={item.imgSrc1} className="w-full h-48 object-cover rounded-t-3xl" alt={`${item.title} Image`} />
        <div className="flex flex-col p-4 h-full justify-between">
          <div>
            <p className="text-gray-600 text-sm mb-4">{item.description}</p>
            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
          </div>
          {/* {/ Learn More button inside and at the bottom of the card /} */}
          <div className="mt-auto flex justify-center">
           <button className="bg-white text-black p-2 rounded-full flex items-center">
              <span className="mr-2">Learn More</span>
              <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 6l6 6-6 6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
             </button> 
        
            
          </div>
          
        </div>
        
      </div>
    </div>

    
    
  ));

  return (
    <AliceCarousel
      mouseTracking
      items={carouselItems}
      responsive={responsive}
      controlsStrategy="alternate"
      autoPlay
      autoPlayInterval={3000}
      infinite
    />
  );
};

export default Technology;