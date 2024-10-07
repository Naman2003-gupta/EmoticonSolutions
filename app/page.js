"use client";

import React, { Suspense, lazy } from 'react';

const Features = lazy(() => import('../components/home/Features'));
const About = lazy(() => import('../components/home/About'));
const Testimonials = lazy(() => import('../components/home/Testimonials'));
const ParallaxSection = lazy(() => import('../components/home/ParallaxSection'));
const Hero = lazy(() => import('@/components/home/hero'));
const WhyChooseUs = lazy(() => import('../components/aboutUs/WhyChooseUs'));
const ContactForm = lazy(() => import('../components/contactForm/ContactForm'));
const Blog = lazy(() => import('../components/home/Blog'));
const Feature = lazy(() => import('../components/home/Feature'));

const Page = () => {
  const sectionData = {
    title: 'Why Choose Us',
    description:
      'More the years, the better the solutions! We have been partnering with brands and offering our expertise for more than a decade.',
    imageSrc: '/home/Hww.jpg',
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
    <div className="px-6 z-10 ">
      <Suspense fallback={<div>Loading...</div>}>
        <Hero />
      </Suspense>
      
      <Suspense fallback={<div>Loading...</div>}>
        <Features />
      </Suspense>
      
      <div className="py-8">
        <Suspense fallback={<div>Loading...</div>}>
          <Feature /> 
        </Suspense>
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <About />
      </Suspense>
      
      <div className="py-8">
        <Suspense fallback={<div>Loading...</div>}>
          <ParallaxSection
            heading="Welcome to Our Company"
            description="We deliver innovative solutions to transform your business with cutting-edge technology and creative strategies."
            buttonText="Learn More"
            buttonSize="py-2 px-6"
            buttonOnClick={handleButtonClick}
            backgroundImage="https://images.pexels.com/photos/3184289/pexels-photo-3184289.jpeg"
          />
        </Suspense>
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <Testimonials />
      </Suspense>

      <Suspense fallback={<div>Loading...</div>}>
        <WhyChooseUs sectionData={sectionData} />
      </Suspense>
      

      <div className="py-8">
        <Suspense fallback={<div>Loading...</div>}>
          <Blog />
        </Suspense>
      </div>

      <div className='flex justify-center bg-white p-1'>
        <Suspense fallback={<div>Loading...</div>}>
          <ContactForm />
        </Suspense>
      </div>

      <div className="py-8">
        <Suspense fallback={<div>Loading...</div>}>
          <ParallaxSection
            heading="Thank You for Reaching Out!"
            description="We appreciate your interest and will get back to you as soon as possible. Your message is important to us."
            buttonText="Email Us"
            buttonSize="py-2 px-6"
            buttonOnClick={() => window.location.href = 'mailto:emoticonsolutions@gmail.com'}
            backgroundImage="https://images.pexels.com/photos/3862599/pexels-photo-3862599.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          />
        </Suspense>
      </div>
    </div>
  );
};

export default Page;
