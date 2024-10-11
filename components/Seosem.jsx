import React from 'react';

const SeoSemSection = () => {
  return (
    <section className="bg-[#1992B2] py-16 px-4 sm:px-8 lg:px-16 flex flex-col items-center text-white">
      <div className="flex flex-col items-center space-y-6 md:space-y-8">
        <div className="flex items-center space-x-4 md:space-x-6">
          <div className="flex flex-col items-center space-y-2">
            <img src="https://www.code-brew.com/wp-content/uploads/2019/11/777168@2x.png" alt="SEO Icon" className="w-12 h-12 object-cover"
            loading="lazy"/>
            <h3 className="text-2xl font-semibold">SEO</h3>
          </div>
          
          <span className="text-3xl font-bold">+</span>

          <div className="flex flex-col items-center space-y-2">
            <img src="https://www.code-brew.com/wp-content/uploads/2019/11/target@2x.png" alt="SEM Icon" className="w-12 h-12 object-cover"
            loading="lazy" />
            <h3 className="text-2xl font-semibold">SEM</h3>
          </div>

          <span className="text-3xl font-bold">=</span>

          <div className="flex flex-col items-center space-y-2">
            <img src="https://www.code-brew.com/wp-content/uploads/2019/11/digital-marketing@2x.png" className="w-12 h-12 object-cover" 
            loading="lazy"/>
            <h3 className="text-xl font-semibold text-center">Complete <br /> Marketing Suite</h3>
          </div>
        </div>

        <ul className="space-y-4 text-gray-800 max-w-xl">
          <li className="flex items-start space-x-2">
            <span className="text-white">•</span>
            <p>
              SEO seems to be a more permanent solution, but it is a time-taking process too. Meanwhile, SEM delivers faster results, at a reasonable cost.
            </p>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-white">•</span>
            <p>
              For your business to grab the eyeballs & drive conversions quickly, you need them both.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default SeoSemSection;
