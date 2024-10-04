"use client";

import React from 'react';
import Features from '../components/home/Features';
import About from '../components/home/About';
import Testimonials from '../components/home/Testimonials';
import ParallaxSection from '../components/home/ParallaxSection';
import Hero from '../components/home/Hero';
import WhyChooseUs from '../components/aboutUs/WhyChooseUs';
import ContactForm from '../components/contactForm/ContactForm';
import Blog from '../components/home/Blog'; 
import Feature  from '../components/home/Feature';

const Page = () => {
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

  const handleButtonClick = () => {
    console.log('Button clicked!');
  };

  return (
    <div className="px-6 z-10">
      {/* Hero Section */}
      <Hero />
      
      {/* Features Section */}
      <Features />
      
      {/* About Section */}
      <About />
      
      {/* Parallax Section */}
      <div className="py-8">
        <ParallaxSection
          heading="Welcome to Our Company"
          description="We deliver innovative solutions to transform your business with cutting-edge technology and creative strategies."
          buttonText="Learn More"
          buttonSize="py-2 px-6"
          buttonOnClick={handleButtonClick}
          backgroundImage="https://images.pexels.com/photos/3184289/pexels-photo-3184289.jpeg"
        />
      </div>

      {/* Testimonial Section */}
      <Testimonials />

      {/* Why Choose Us  */}
      <WhyChooseUs sectionData={sectionData} />
      
      {/* Blog*/}
      <div className="py-8">
        <Blog />
      </div>

      {/* Features */}
      <div className="py-8">
        <Feature /> 
      </div>

      {/* Contact Us */}
      <div className='flex justify-center bg-white p-1'>
        <ContactForm />
      </div>

      {/* Thank You */}
      <div className="py-8">
        <ParallaxSection
          heading="Thank You for Reaching Out!"
          description="We appreciate your interest and will get back to you as soon as possible. Your message is important to us."
          buttonText="Email Us"
          buttonSize="py-2 px-6"
          buttonOnClick={() => window.location.href = 'mailto:emoticonsolutions@gmail.com'}
          backgroundImage="https://images.pexels.com/photos/3862599/pexels-photo-3862599.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        />
      </div>
    </div>
  );
};

export default Page;
