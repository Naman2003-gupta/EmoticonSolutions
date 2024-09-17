import { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "CEO, TechCorp",
    feedback: "Amazing service! Highly recommend working with this team.",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    pos: -2,
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Marketing Manager, Creative Co.",
    feedback: "Great experience! The project was delivered on time and exceeded expectations.",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    pos: -1,
  },
  {
    id: 3,
    name: "Michael Brown",
    role: "Product Manager, Innovate Inc.",
    feedback: "Outstanding results. The team is very professional and detail-oriented.",
    image: "https://images.pexels.com/photos/1181695/pexels-photo-1181695.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    pos: 0,
  },
  {
    id: 4,
    name: "Lisa White",
    role: "CTO, BuildRight Solutions",
    feedback: "Fantastic collaboration. They really understood our needs and delivered accordingly.",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    pos: 1,
  },
  {
    id: 5,
    name: "David Green",
    role: "Founder, StartUp Lab",
    feedback: "Absolutely thrilled with the outcome! Will definitely work with them again.",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500",
    pos: 2,
  },
];

const Testimonials = () => {
  const [items, setItems] = useState(testimonials);

  // Auto-slide functionality (set to 10 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      handleClick(1); // Move to the next slide automatically
    }, 10000); // Change the slide every 10 seconds
    return () => clearInterval(interval);
  }, [items]);

  const handleClick = (newActivePos) => {
    const updatedItems = items.map((item) => ({
      ...item,
      pos: getPos(item.pos, newActivePos),
    }));
    setItems(updatedItems);
  };

  const getPos = (current, active) => {
    let newPos = current - active;

    // Wrap around for circular carousel effect
    if (newPos < -2) {
      return 2;
    } else if (newPos > 2) {
      return -2;
    }
    return newPos;
  };

  // Instantly change to the clicked testimonial
  const handleNavClick = (index) => {
    const currentActiveIndex = items.find((item) => item.pos === 0).id - 1;
    const newActivePos = index - currentActiveIndex;
    handleClick(newActivePos);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center pt-20 pb-8">
      {/* Testimonials */}
      <ul className="relative flex justify-center w-full h-[500px] list-none perspective-300">
        {items.map((item) => (
          <li
            key={item.id}
            data-pos={item.pos}
            className={`absolute flex flex-col items-center justify-center rounded-lg shadow-md w-[40%] h-full p-6 text-white text-xl transition-transform duration-300 ${
              item.pos === 0
                ? "z-10"
                : item.pos === -1 || item.pos === 1
                ? "opacity-70 grayscale blur-[1px] scale-90 z-5"
                : "opacity-40 grayscale blur-[3px] scale-80 z-3"
            }`}
            style={{
              background: `linear-gradient(45deg, ${
                item.id % 2 === 0 ? "#fdbb2d" : "#22c1c3"
              } 0%, ${item.id % 2 === 0 ? "#904ED4" : "#2D35EB"} 100%)`,
              transform: `translateX(${
                item.pos === -2
                  ? "-70%"
                  : item.pos === -1
                  ? "-40%"
                  : item.pos === 1
                  ? "40%"
                  : item.pos === 2
                  ? "70%"
                  : "0"
              }) scale(${item.pos === 0 ? 1 : item.pos === -1 || item.pos === 1 ? 0.9 : 0.8})`,
            }}
            onClick={() => handleClick(item.pos)}
          >
            {item.pos === 0 && ( // Show content for active slide
              <>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-full mb-4"
                />
                <h3 className="text-[4vw] md:text-lg font-bold mb-2">{item.name}</h3>
                <p className="text-[3.5vw] md:text-sm italic mb-4">{item.role}</p>
                <p className="text-[2.2vw] md:text-center">{item.feedback}</p>
              </>
            )}
          </li>
        ))}
      </ul>

      {/* Navigation Circles with images */}
      <div className="flex mt-8 space-x-4">
        {testimonials.map((item, index) => (
          <div
            key={item.id}
            onClick={() => handleNavClick(index)}
            className={`w-12 h-12 rounded-full cursor-pointer transition-transform duration-200 ${
              items.find((i) => i.pos === 0).id === item.id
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
