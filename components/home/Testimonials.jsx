import React, { useMemo, useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "CEO, TechCorp",
    feedback: "Amazing service! Highly recommend working with this team.",
    image:
      "https://images.pexels.com/photos/5668774/pexels-photo-5668774.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Marketing Manager, Creative Co.",
    feedback:
      "Great experience! The project was delivered on time and exceeded expectations.",
    image:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
  },
  {
    id: 3,
    name: "Michael Brown",
    role: "Product Manager, Innovate Inc.",
    feedback: "Outstanding results. The team is very professional and detail-oriented.",
    image:
      "https://images.pexels.com/photos/1181695/pexels-photo-1181695.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
  },
  {
    id: 4,
    name: "Lisa White",
    role: "CTO, BuildRight Solutions",
    feedback:
      "Fantastic collaboration. They really understood our needs and delivered accordingly.",
    image:
      "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
  },
  {
    id: 5,
    name: "David Green",
    role: "Founder, StartUp Lab",
    feedback:
      "Absolutely thrilled with the outcome! Will definitely work with them again.",
    image:
      "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Autoplay logic
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval); // Clean up interval on unmount
  }, []);

  const positionStyles = useMemo(() => {
    const totalCards = testimonials.length;

    return testimonials.map((_, index) => {
      const offset = (index - activeIndex + totalCards) % totalCards;

      switch (offset) {
        case 0:
          return {
            transform: "translateX(0%) scale(1)",
            zIndex: 3,
            opacity: 1,
          };
        case 1:
          return {
            transform: "translateX(60%) scale(0.85)",
            zIndex: 2,
            opacity: 0.8,
          };
        case 2:
          return {
            transform: "translateX(120%) scale(0.7)",
            zIndex: 1,
            opacity: 0.6,
          };
        case totalCards - 1:
          return {
            transform: "translateX(-60%) scale(0.85)",
            zIndex: 2,
            opacity: 0.8,
          };
        case totalCards - 2:
          return {
            transform: "translateX(-120%) scale(0.7)",
            zIndex: 1,
            opacity: 0.6,
          };
        default:
          return {};
      }
    });
  }, [activeIndex]);

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 3000); // Change the interval time as needed

    return () => clearInterval(interval); // Clean up the interval on unmount
  }, []);

  return (
    <div className="w-full flex flex-col items-center justify-center pt-[3vw] pb-10">
    <div  className="pb-[2vw]">
      <h2 className="font-medium text-[3vh] md:text-[4vw]">
      Words from Our <span className="text-[#ffab00]">Clients</span>
      </h2>
    </div>
      <ul className="relative flex justify-center w-[60vw] h-[40vh] md:h-[50vh] lg:h-[70vh] list-none perspective-300 cursor-pointer">
        {testimonials.map((item, index) => (
          <li
            key={item.id}
            className="absolute flex flex-col items-center justify-center rounded-lg shadow-md w-[31vw] md:w-[45%] lg:w-[40%] h-full p-6 text-white text-xl transition-transform duration-300 cursor-pointer"
            style={{
              background: `linear-gradient(45deg, ${
                item.id % 2 === 0 ? "#fdbb2d" : "#22c1c3"
              } 0%, ${item.id % 2 === 0 ? "#904ED4" : "#2D35EB"} 100%)`,
              ...positionStyles[index],
            }}
            onClick={() => setActiveIndex((activeIndex + 1) % testimonials.length)}
          >
            {index === activeIndex ? (
              <>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[16vw] h-[16vw] md:w-36 md:h-36 rounded-full"
                />
                <div className="py-[2vw] md:py-[0.5vw] flex flex-col gap-[2vw] md:gap-[0.6vw]">
                  <h3 className=" text-[2.6vw] md:text-[2vw] lg:text-[1.8vw] font-bold pb-[1vw] leading-[3vw] text-center">
                    {item.name}
                  </h3>
                  <p className=" text-center text-[2vw] md:text-[1.7vw] lg:text-[1.5vw] italic pb-[0.3vw] leading-[2.5vw]">
                    {item.role}
                  </p>
                  <p className="text-[0.6rem] leading-[2.8vw] text-center sm:text-[1.5vw] sm:leading-none md:text-[2vw] md:leading-none">
                    {item.feedback}
                  </p>
                </div>
              </>
            ) : (
              <>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[10vw] h-[10vw] md:w-20 md:h-20 rounded-full opacity-80"
                />
                <h3 className="text-[1.5vw] font-semibold mt-4">{item.name}</h3>
                <p className="text-[1.2vw] opacity-70">{item.role}</p>
              </>
            )}
          </li>
        ))}
      </ul>

      <div className="flex mt-10 space-x-6 hidden md:flex">
        {testimonials.map((item, index) => (
          <div
            key={item.id}
            onClick={() => setActiveIndex(index)}
            className={`w-14 h-14 md:w-16 md:h-16 rounded-full cursor-pointer transition-transform duration-200 ${
              activeIndex === index
                ? "border-4 border-blue-500 transform scale-110"
                : "opacity-60"
            }`}
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
