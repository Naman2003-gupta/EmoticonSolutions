"use client";

import React from 'react';

import Features from '../components/home/Features';
import About from '../components/home/About';
import Testimonials from '../components/home/Testimonials';
import ParallaxSection from '../components/home/ParallaxSection';
import CustomTimeline from '../components/home/Aisehi'; // Ensure the correct import
import Hero from '@/components/home/hero';
import ContactForm from '@/components/contactForm/ContactForm';

const Page = () => {
  const handleButtonClick = () => {
    console.log('Button clicked!');
  };

  return (
    <div className="px-6 py-8 z-10">
      {/* Hero Section */}
      <ContactForm/>
      <Hero />
      {/* Features Section */}
      <Features />
      {/* About Section */}
      <About />
      {/* Parallax Section */}
      <ParallaxSection
        heading="Welcome to Our Company"
        description="We deliver innovative solutions to transform your business with cutting-edge technology and creative strategies."
        buttonText="Learn More"
        buttonSize="py-2 px-6"
        buttonOnClick={handleButtonClick}
      />

      {/* Testimonial Section */}
      <Testimonials />
    </div>
  );
};

export default Page;
