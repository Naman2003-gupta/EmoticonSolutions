import { useState, useEffect, useRef } from 'react';

export default function InfiniteCarousel({images = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [carouselImages, setCarouselImages] = useState(images.concat(images)); // Initial duplicate
  const carouselRef = useRef();

  const openModal = (index) => {
    setSelectedIndex(index % images.length); // Keep index within original image length
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedIndex(null);
  };

  const showNext = () => {
    setSelectedIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const showPrev = () => {
    setSelectedIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (carouselRef.current && carouselRef.current.scrollLeft >= carouselRef.current.scrollWidth / 2) {
        setCarouselImages((prev) => prev.concat(images));
        carouselRef.current.scrollLeft -= carouselRef.current.scrollWidth / 4;
      }
    };

    const carouselElement = carouselRef.current;
    carouselElement?.addEventListener('scroll', handleScroll);

    return () => {
      carouselElement?.removeEventListener('scroll', handleScroll);
    };
  }, [images]);

  return (
    <div className="flex flex-col items-center justify-center w-full pt-[2vw]">
    <div  className="pb-[2vw]">
      <h2 className="font-medium text-[3vh] md:text-[4vw]">
       Our <span className="text-[#ffab00]">Partners</span>
      </h2>
    </div>

      {/* Carousel */}
      <div ref={carouselRef} className="relative overflow-hidden w-full flex justify-center items-center">
        <div className="flex animate-marquee space-x-4">
          {carouselImages.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`carousel-image-${index}`}
              className="object-cover cursor-pointer w-[20vw] h-[20vw] rounded-lg"
              onClick={() => openModal(index % images.length)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {isOpen && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          onClick={closeModal}
        >
          <div
            className="relative p-4 bg-white rounded-lg shadow-lg max-w-[90vw] max-h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[selectedIndex]}
              alt={`Selected Partner ${selectedIndex}`}
              className="w-full h-full object-contain"
            />
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-xl font-semibold text-gray-700 hover:text-gray-900"
            >
              &times;
            </button>
            {/* Navigation Buttons */}
            <button
              onClick={showPrev}
              className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-gray-200 bg-opacity-50 hover:bg-opacity-75 text-gray-700 rounded-full p-2"
            >
              &#8592;
            </button>
            <button
              onClick={showNext}
              className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-gray-200 bg-opacity-50 hover:bg-opacity-75 text-gray-700 rounded-full p-2"
            >
              &#8594;
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: calc(200%);
          animation: marquee 12s linear infinite;
        }
      `}</style>
    </div>
  );
}
