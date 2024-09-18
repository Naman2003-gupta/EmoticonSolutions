"use client"
import Head from 'next/head';
import React, { useRef } from 'react';

export default function ReturnsPolicy() {
  const overviewRef = useRef(null);
  const serviceRef = useRef(null);
  const refundRef = useRef(null);
  const exceptionsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Head>
        <title>Returns Policy - Emoticon Technologies</title>
      </Head>
      <div className="min-h-screen bg-gray-100 py-16 px-6 sm:px-12 lg:px-24">
        {/* Header Section */}
        <header className="max-w-4xl mx-auto mb-16 text-center">
          <h1 className="text-5xl font-semibold text-gray-900 mb-4">Returns Policy</h1>
          <p className="text-lg text-gray-700">
            Understand our policy for service returns, including web development, app development, graphic design, and digital marketing services.
          </p>
        </header>

        {/* Main Content Section */}
        <main className="max-w-4xl mx-auto flex flex-col lg:flex-row">
          {/* Sidebar Navigation */}
          <nav className="lg:w-1/4 mb-8 lg:mb-0 lg:mr-8">
            <ul className="space-y-4">
              <li>
                <button
                  onClick={() => scrollToSection(overviewRef)}
                  className="text-lg font-medium text-gray-800 hover:text-blue-600"
                >
                  Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection(serviceRef)}
                  className="text-lg font-medium text-gray-800 hover:text-blue-600"
                >
                  Service Returns
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection(refundRef)}
                  className="text-lg font-medium text-gray-800 hover:text-blue-600"
                >
                  Refunds
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection(exceptionsRef)}
                  className="text-lg font-medium text-gray-800 hover:text-blue-600"
                >
                  Exceptions
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection(contactRef)}
                  className="text-lg font-medium text-gray-800 hover:text-blue-600"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </nav>

          {/* Content Sections */}
          <div className="lg:w-3/4">
            <section ref={overviewRef} id="overview" className="mb-12">
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">Overview</h2>
              <div className="border-t border-gray-300 mb-8"></div>
              <p className="text-lg text-gray-700">
                This policy outlines the terms and conditions for returning services provided by Emoticon Technologies. This applies to all services including web development, app development, graphic design, and digital marketing.
              </p>
            </section>

            <section ref={serviceRef} id="service" className="mb-12">
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">Service Returns</h2>
              <div className="border-t border-gray-300 mb-8"></div>
              <p className="text-lg text-gray-700">
                We strive to deliver high-quality services. If you are not satisfied with the service provided, please follow these steps:
              </p>
              <ol className="list-decimal list-inside text-gray-700 mt-4">
                <li>Contact our support team within 14 days of receiving the service.</li>
                <li>Provide detailed feedback about the issues encountered.</li>
                <li>Work with our team to resolve the issue or reach a mutually agreed-upon solution.</li>
              </ol>
            </section>

            <section ref={refundRef} id="refunds" className="mb-12">
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">Refunds</h2>
              <div className="border-t border-gray-300 mb-8"></div>
              <p className="text-lg text-gray-700">
                Refunds for services are evaluated on a case-by-case basis. If a refund is approved, it will be processed within 30 days of approval.
              </p>
            </section>

            <section ref={exceptionsRef} id="exceptions" className="mb-12">
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">Exceptions</h2>
              <div className="border-t border-gray-300 mb-8"></div>
              <p className="text-lg text-gray-700">
                The following types of services are not eligible for returns or refunds:
              </p>
              <ul className="list-disc list-inside text-gray-700 mt-4">
                <li>Custom design work that has been approved and finalized.</li>
                <li>Services that have been completed and delivered as agreed.</li>
              </ul>
            </section>

            <section ref={contactRef} id="contact">
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">Contact Us</h2>
              <div className="border-t border-gray-300 mb-8"></div>
              <p className="text-lg text-gray-700">
                For further assistance or to initiate a return request, please contact us at <a href="mailto:contact@emoticontech.com" className="text-blue-500 hover:underline">contact@emoticontech.com</a> or call us at (123) 456-7890.
              </p>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
