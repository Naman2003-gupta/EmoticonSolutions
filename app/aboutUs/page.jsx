"use client"

import React, { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
import Button from '@/components/buttons/button';


const Page = () => {
  const services = [
    { title: "Web & Mobile Development", icon: "💻", borderColor: "#22c55e" },
    { title: "Product Management", icon: "📧", borderColor: "#3b82f6" },
    { title: "Fast Customer Support", icon: "📞", borderColor: "#f97316" },
    { title: "Human Resources", icon: "🔔", borderColor: "#000000" },
    { title: "Design and Creatives", icon: "📑", borderColor: "#6b7280" },
    { title: "Marketing and Communication", icon: "📈", borderColor: "#ef4444" },
    { title: "Business Development", icon: "💼", borderColor: "#71717a" },
    { title: "04 More Service", icon: "↗️", borderColor: "#eab308" },
  ];

  const features = [
    {
      title: 'Feature 1',
      description: 'Description for Feature 1.',
      image: '/path/to/image1.png',
    },
    {
      title: 'Feature 2',
      description: 'Description for Feature 2.',
      image: '/path/to/image2.png',
    },
    {
      title: 'Feature 3',
      description: 'Description for Feature 3.',
      image: '/path/to/image3.png',
    },
  ];

  const items = [
    {
      iconPath: "M12 4.354a4.001 4.001 0 100 7.292M12 17.646a3.999 3.999 0 100-7.292",
      title: "Free Icon Plugin",
      description: "Nullam ullamcorper condimentum urna eu accumsan.",
    },
    {
      iconPath: "M12 2a10 10 0 0110 10 10 10 0 01-10 10 10 10 0 01-10-10A10 10 0 0112 2z",
      title: "Custom Solutions",
      description: "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
    },
    {
      iconPath: "M12 4.354a4.001 4.001 0 100 7.292M12 17.646a3.999 3.999 0 100-7.292",
      title: "Free Icon Plugin",
      description: "Nullam ullamcorper condimentum urna eu accumsan.",
    },
    {
      iconPath: "M12 2a10 10 0 0110 10 10 10 0 01-10 10 10 10 0 01-10-10A10 10 0 0112 2z",
      title: "Custom Solutions",
      description: "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
    },
    {
      iconPath: "M12 4.354a4.001 4.001 0 100 7.292M12 17.646a3.999 3.999 0 100-7.292",
      title: "Free Icon Plugin",
      description: "Nullam ullamcorper condimentum urna eu accumsan.",
    },
    {
      iconPath: "M12 2a10 10 0 0110 10 10 10 0 01-10 10 10 10 0 01-10-10A10 10 0 0112 2z",
      title: "Custom Solutions",
      description: "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
    },
  ];


  const [showMore, setShowMore] = useState(false);

  const handleToggle = () => {
    setShowMore(!showMore);
  };





  const [expandedIndices, setExpandedIndices] = useState([]);

  const toggleAccordion = (index) => {
    setExpandedIndices((prevIndices) => {
      if (prevIndices.includes(index)) {
        return prevIndices.filter((i) => i !== index);
      } else {
        return [...prevIndices, index];
      }
    });
  };




  const clients = [
    { img: 'images/clients/a.jpg', name: 'Vinod Thapa', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
    { img: 'images/clients/b.jpg', name: 'Vinod Thapa', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
    { img: 'images/clients/b.jpg', name: 'Vinod Thapa', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
    { img: 'images/clients/b.jpg', name: 'Vinod Thapa', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
    { img: 'images/clients/b.jpg', name: 'Vinod Thapa', title: 'Entrepreneur', message: 'Calvin: You know sometimes when I\'m talking, my words can\'t keep up with my thoughts... I wonder why we think faster than we speak. Hobbes: Probably so we can think twice.' },
  ];



  const questions = [
    {
      title: "How to build your own UX strategy?",
      answer: "Here are five simple steps..."
    },
    {
      title: "Where Could a Career in UX Take You?",
      answer: "Agency vs. In-house vs. Freelance"
    },
    {
      title: "What is a Problem Statement in UX and How to Write One?",
      answer: "A clear and concise statement that defines the problem you're trying to solve."
    },
    {
      title: "What techniques do UX designers employ to arrive at a succinct problem statement?",
      answer: "User research, empathy mapping, and storyboarding are some common methods."
    },
    {
      title: "What obstacles are users facing? What are they trying to do?",
      answer: "Understanding user pain points is crucial for effective UX design."
    }
  ];





  const sectionData = {
    title: "Why Choose Us",
    description: "More the years, the better the solutions! We have been partnering with brands and offering our expertise for more than a decade.",
    imageSrc: "https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2023/06/30185457/hm_whychs-new.png",
    features: [
      { title: "Quality", description: "We aim to deliver high-quality products." },
      { title: "Reliability", description: "We are always dependable and consistent." },
      { title: "Flexibility", description: "We adapt to meet our clients' needs." },
      { title: "Competence", description: "Our team consists of highly skilled professionals." },
    ],
  };











  const useIntersectionObserver = (ref, options) => {
    const [isIntersecting, setIsIntersecting] = useState(false);

    useEffect(() => {
      const observer = new IntersectionObserver(([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      }, options);

      if (ref.current) {
        observer.observe(ref.current);
      }

      return () => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      };
    }, [ref, options]);

    return isIntersecting;
  };




  return (
    <div className="bg-white flex flex-col gap-[5vw] text-black  py-[10vw]">
      {/* Section-1 --> hero section */}
      <div className="px-[4vw] sm:px-[6vw]">
        <div className="py-8 lg:py-16 px-2 sm:px-8">
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative w-full h-full">
              <img
                src="https://codewithsadee.github.io/desinic/assets/images/about-banner.png"
                alt="Person working at desk"
                objectFit="cover"
                className="rounded-lg"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-[6vw] sm:text-[4vw] lg:text-[3vw] font-bold mb-4 text-center lg:text-left leading-9 text-[#1F2470]">
                Why Our <span className="text-[#FFAB00]">Agency</span>
              </h2>
              <div className="w-[20vw] sm:w-[15vw] h-[0.5vw] sm:h-[0.3vw] bg-gradient-to-r from-[#1F2470] to-[#FFAB00] mb-6 mx-auto lg:mx-0"></div>
              <p className="text-gray-600 mb-4 text-center lg:text-left text-[4vw] sm:text-[2vw] lg:text-[1.2vw]">
                In dictum aliquam turpis lacinia iaculis. Fusce vel malesuada magna. Nulla vel maximus risus. Donec volutpat metus lacinia risus accumsan, ac bibendum libero efficitur. Pellentesque nec nisi sit amet magna tempus hendrerit ut a odio.
              </p>
              <p className="text-gray-600 mb-6 text-center lg:text-left text-[4vw] sm:text-[2vw] lg:text-[1.2vw]">
                Praesent rhoncus commodo tortor, id pulvinar nisl blandit at. Nulla facilisi. Quisque turpis ante, vehicula condimentum arcu.
              </p>
              <div className="flex justify-center lg:justify-start space-x-4 sm:space-x-8">
                <div className="text-center shadow-md px-[1vw] py-[0.5vw]">
                  <h3 className="text-[6vw] sm:text-4xl font-bold text-[#FFAB00]">9875</h3>
                  <p className="text-[3.5vw] sm:text-lg text-[#1F2470] font-semibold">Satisfied Clients</p>
                </div>
                <div className="text-center shadow-md px-[1vw] py-[0.5vw]">
                  <h3 className="text-[6vw] sm:text-4xl font-bold text-[#FFAB00]">7894</h3>
                  <p className="text-[3.5vw] sm:text-lg text-[#1F2470] font-semibold">Projects Launched</p>
                </div>
                <div className="text-center shadow-md px-[1vw] py-[0.5vw]">
                  <h3 className="text-[6vw] sm:text-4xl font-bold text-[#FFAB00]">65</h3>
                  <p className="text-[3.5vw] sm:text-lg text-[#1F2470] font-semibold">Years Completed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section-2 -->  Our Team */}
      <div className="divider">
        <section className="section section-testimonial">
          <div className="container mx-auto px-[5vw]">
            <h2 className="text-3xl font-bold text-center mb-8">Happy Client Works</h2>
            <Swiper
              pagination={{ clickable: true }}
              modules={[Pagination, Autoplay]}
              autoplay={{ delay: 3000, disableOnInteraction: false }} // Infinite autoplay
              loop={true} // Enable infinite loop
              spaceBetween={30} // Adjust spacing
              slidesPerView={1} // Default to 1 slide per view
              breakpoints={{
                640: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
              }} // Responsive breakpoints
              className="mySwiper">
              {clients.map((client, index) => (
                <SwiperSlide key={index}>
                  <div className="swiper-client-msg bg-gray-100 rounded-lg shadow-lg p-6">
                    <p className="relative text-left text-lg mb-6">{client.message}</p>
                  </div>
                  <div className="swiper-client-data flex items-center justify-center 
                  mt-[5vw] mb-[12vw] 
                  sm:mt-[3vw] sm:mb-[6vw] 
                  md:mt-[2vw] md:mb-[6vw] 
                  lg:mt-[2vw] lg:mb-[4vw] 
                  ">
                    <figure className="mr-4">
                      <img
                        loading="lazy"
                        src={client.img}
                        alt={client.name}
                        className="rounded-full border-4 border-blue-200
                         w-[15vw] h-[15vw] 
                         sm:w-[10vw] sm:h-[10vw] 
                         md:w-[8vw] md:h-[8vw] 
                         lg:w-[5vw] lg:h-[5vw]
                        "
                      />
                      {/*  sm:w-20 sm:h-20 lg:w-24 lg:h-24 */}
                    </figure>
                    <div className="client-data-details">
                      <p className="font-bold text-lg">{client.name}</p>
                      <p className="text-sm text-gray-500">{client.title}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

      </div>

      {/* Section-3 --> What we offer */}
      <div className="divider">
        <section className="py-16 text-center">
          <h2 className="text-3xl font-bold mb-10">
            Managing your business with our <span className="text-[#FFAB00]">best service</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mx-auto max-w-screen-lg">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 rounded-lg shadow-lg transition-all duration-300 transform hover:-translate-y-2"
                style={{
                  borderBottom: '4px solid transparent',
                  transition: 'border-color 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = service.borderColor)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'transparent')}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold">{service.title}</h3>
                {service.highlighted && (
                  <div className="mt-4 h-1 w-full transition-all duration-300" />
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Section-4 --> Why Choose Us */}
      <div class="divider px-[12vw]">
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8">Why Choose Us</h2>
            <p className="text-lg text-gray-700 text-center mb-12">
              Get the most out of reduction in your team&apos;s operating costs for the whole product which creates amazing UI/UX experiences.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center p-6 bg-gray-100 rounded-lg shadow-md group hover:bg-[#FFAB00] transition-colors duration-300"
                >
                  <div className="flex justify-center mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-12 w-12 text-blue-500 group-hover:text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.iconPath} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-white">{item.title}</h3>
                  <p className="text-gray-500 group-hover:text-white text-center">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


      </div>

      {/* Section-5 --> Freq ask que*/}
      <div className="divider px-4 sm:px-[10vw] py-8">
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md flex flex-col sm:flex-row items-center justify-evenly">
          <div className="w-full sm:w-1/3 px-4 sm:px-[2vw] mb-6 sm:mb-0">
            <h2 className="text-xl sm:text-[2.5vw] lg:text-[3vw] font-bold mb-4 leading-tight sm:leading-[3.5vw]">
              Frequently Asked Questions
            </h2>
            <Button />
          </div>
          <div className="space-y-4 w-full sm:w-2/3">
            {questions.map((question, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 cursor-pointer ${expandedIndices.includes(index) ? 'bg-[#FFAB00] text-white' : ''
                  }`}
                onClick={() => toggleAccordion(index)}
              >
                <div className="w-full flex justify-between">
                  <h3 className="text-base sm:text-lg font-semibold mb-2 flex items-center">
                    {question.title}
                  </h3>
                  <span className="ml-2 justify-end font-bold text-lg sm:text-xl">
                    {expandedIndices.includes(index) ? '-' : '+'}
                  </span>
                </div>
                {expandedIndices.includes(index) && (
                  <p className="text-sm sm:text-base text-white">{question.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section-6 --> Why Choose US */}
      <div className="divider">

        <section className="p-4 sm:p-6 md:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">{sectionData.title}</h2>
          <p className="text-base sm:text-lg text-center mb-6 sm:mb-8">{sectionData.description}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="w-full sm:w-2/3 md:w-1/2 mb-6 sm:mb-0">
              <img src={sectionData.imageSrc} alt="Why Choose Us" className="w-full h-auto object-cover" />
            </div>
            <div className="w-full sm:w-1/2 md:w-1/3 p-4 flex flex-col gap-5 justify-center items-center">
              {sectionData.features.map((feature, index) => {
                const ref = useRef(null);
                const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

                return (
                  <div
                    key={index}
                    ref={ref}
                    className={`w-full rounded-3xl py-4 px-6 flex gap-4 bg-gray-200 text-black hover:bg-[#FFAB00] hover:text-white transition duration-300 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transition: 'opacity 0.6s ease-out, transform 0.6s ease-out' }}
                  >
                    <div className="w-12 sm:w-1/12">
                      <img
                        src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/www.apptunix.com/wp-content/uploads/2022/12/Group-390796.svg"
                        className="h-auto w-full object-cover rounded-full"
                        alt="Feature Icon"
                      />
                    </div>
                    <div className="w-11/12">
                      <h3 className="text-lg sm:text-xl md:text-[1.5vw] font-bold">{feature.title}</h3>
                      <p className="text-sm sm:text-base md:text-[1vw]">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>


      </div>




    </div>
  )
}

export default Page
