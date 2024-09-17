import { React, useState, useRef, useEffect } from 'react';

function WhyChooseUs() {
  const sectionData = {
    title: 'Why Choose Us',
    description:
      'More the years, the better the solutions! We have been partnering with brands and offering our expertise for more than a decade.',
    imageSrc:
      'https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2023/06/30185457/hm_whychs-new.png',
    features: [
      { title: 'Quality', description: 'We aim to deliver high-quality products.' },
      { title: 'Reliability', description: 'We are always dependable and consistent.' },
      { title: 'Flexibility', description: 'We adapt to meet our clients\' needs.' },
      { title: 'Competence', description: 'Our team consists of highly skilled professionals.' }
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

  const Feature = ({ feature }) => {
    const ref = useRef(null);
    const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

    return (
      <div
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
  };

  return (
    <div>
      <section className="p-4 sm:p-6 md:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">{sectionData.title}</h2>
        <p className="text-base sm:text-lg text-center mb-6 sm:mb-8">{sectionData.description}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="w-full sm:w-2/3 md:w-1/2 mb-6 sm:mb-0">
            <img
              src={sectionData.imageSrc}
              alt="Why Choose Us"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="w-full sm:w-1/2 md:w-1/3 p-4 flex flex-col gap-5 justify-center items-center">
            {sectionData.features.map((feature, index) => (
              <Feature key={index} feature={feature} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default WhyChooseUs;
