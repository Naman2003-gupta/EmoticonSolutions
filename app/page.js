"use client";

import React, { Suspense, lazy } from 'react';
import CustomLoader from '../components/PreLoader';
import { useRouter } from 'next/navigation';

const Features = lazy(() => import('../components/home/Features'));
const About = lazy(() => import('../components/home/About'));
const Testimonials = lazy(() => import('../components/home/Testimonials'));
const ParallaxSection = lazy(() => import('../components/home/ParallaxSection'));
const Hero = lazy(() => import('@/components/home/hero'));
const WhyChooseUs = lazy(() => import('../components/aboutUs/WhyChooseUs'));
const ContactForm = lazy(() => import('../components/contactForm/ContactForm'));
const Blog = lazy(() => import('../components/home/Blog'));
const Feature = lazy(() => import('../components/home/Feature'));
const OurPartner = lazy(() => import('../components/home/OurPartner'));

const Spinner = () => {
  return (
    <div className="flex justify-center items-center h-24">
      <div className="spinner w-12 h-12 rounded-full border-4 border-t-4 border-t-[#1992B2] border-[#ffab00] animate-spin"></div>
      <style jsx>{`
        .spinner {
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
            border-color: #1992B2 transparent #1992B2 transparent;
          }
          50% {
            border-color: #ffab00 transparent #ffab00 transparent;
          }
          100% {
            transform: rotate(360deg);
            border-color: #1992B2 transparent #1992B2 transparent;
          }
        }
      `}</style>
    </div>
  );
};

const Page = () => {

  const router = useRouter();

  const sectionData = {
    title: 'Why Choose Us',
    description:
      'More the years, the better the solutions! We have been partnering with brands and offering our expertise for more than a decade.',
    imageSrc: '/home/Hww.jpg',
    features: [
      { title: 'Quality', description: 'We aim to deliver high-quality products.' },
      { title: 'Reliability', description: 'We are always dependable and consistent.' },
      { title: 'Flexibility', description: 'We adapt to meet our clients needs.' },
      { title: 'Competence', description: 'Our team consists of highly skilled professionals.' }
    ],
  };

  // const images = [
  //   '/images/DesignRush.png',
  //   'images/goodfirm.png',
  //   '/images/clutchlogo.png',
  //   '/images/reputedfirms.png',
  // ];

  const handleClick = () => {
    router.push('/aboutUs');
  };

  return (
    <div className="px-6 z-10 ">
      <Suspense fallback={<CustomLoader />}>
        <Hero />
      </Suspense>

      <Suspense fallback={<CustomLoader />}>
        <Features />
      </Suspense>

      <div className="py-8">
        <Suspense fallback={<CustomLoader />}>
          <Feature />
        </Suspense>
      </div>

      <Suspense fallback={<CustomLoader />}>
        <About />
      </Suspense>

      <div className="py-8">
        <Suspense fallback={<CustomLoader />}>
        <div className='w-full flex items-center justify-center'>
          <ParallaxSection
            heading="Welcome to Our Company"
            description="We deliver innovative solutions to transform your business with cutting-edge technology and creative strategies."
            buttonText="Learn More"
            buttonSize="py-2 px-6"
            buttonOnClick={handleClick}
            backgroundImage="https://images.pexels.com/photos/3184289/pexels-photo-3184289.jpeg"
          />
          </div>
        </Suspense>
      </div>

      <Suspense fallback={<CustomLoader />}>
        <Testimonials />
      </Suspense>

      <Suspense fallback={<CustomLoader />}>
        <WhyChooseUs sectionData={sectionData} />
      </Suspense>

      <Suspense fallback={<CustomLoader />}>
      {/* <OurPartner images={images} /> */}
      <OurPartner/>
      </Suspense>

      <div className="py-4">
        <Suspense fallback={<CustomLoader />}>
          <Blog />
        </Suspense>
      </div>

      <div className='flex justify-center bg-white p-1'>
        <Suspense fallback={<CustomLoader />}>
          <ContactForm />
        </Suspense>
      </div>


      <div className="py-8">
        <Suspense fallback={<CustomLoader />}>
        <div className='w-full flex items-center justify-center'>
          <ParallaxSection
           heading="Thank You for Reaching Out!"
           description="We appreciate your interest and will get back to you as soon as possible. Your message is important to us."
           buttonText="Email Us"
           buttonSize="py-2 px-6"
           buttonOnClick={() => window.location.href = 'mailto:emoticonsolutions@gmail.com'}
           backgroundImage="https://images.pexels.com/photos/3862599/pexels-photo-3862599.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          />
          </div>
        </Suspense>
      </div>
    </div>
  );
};

export default Page;
