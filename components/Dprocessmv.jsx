import React from 'react';

const ServiceCard = ({ icon, title, description }) => {
  return (
    <div className="bg-gray-300 rounded-lg p-6 shadow-md text-center">
       
      <div className="text-4xl mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p>{description}</p>
    </div>
  );
};

const Services = () => {
  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
      <ServiceCard 
        icon={<span role="img" aria-label="Web Development">🎓</span>}
        title="Web Development"
        description="Our agency excels in crafting stunning and functional websites."
      />
      <ServiceCard 
        icon={<span role="img" aria-label="Digital Marketing">💻</span>}
        title="App Development"
        description="Our agency excels in crafting stunning and functional Apps."
      />
      <ServiceCard 
        icon={<span role="img" aria-label="UI/UX Design">🌐</span>}
        title="UI/UX Design"
        description="We specialize in creating intuitive and engaging interfaces."
      />
      <ServiceCard 
        icon={<span role="img" aria-label="Digital Marketing">💻</span>}
        title="Digital Marketing"
        description="Our digital marketing strategies are designed to increase your online visibility."
      />
    </div>
  );
};

export default Services;
