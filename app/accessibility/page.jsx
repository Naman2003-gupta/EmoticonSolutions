import Head from 'next/head';

export default function Accessibility() {
  return (
    <>
      <Head>
        <title>Accessibility Statement - Emoticon Technologies</title>
      </Head>
      <div className="min-h-screen bg-gray-100 py-16 px-6 sm:px-12 lg:px-24">
        {/* Header Section */}
        <header className="max-w-4xl mx-auto mb-16 text-center">
          <h1 className="text-5xl font-semibold text-gray-900 mb-4">Accessibility Statement</h1>
          <p className="text-lg text-gray-700">
            Emoticon Technologies is committed to ensuring digital accessibility for all users. This accessibility statement outlines our efforts and how to get in touch with us regarding accessibility issues.
          </p>
        </header>

        {/* Main Content Section */}
        <main className="max-w-4xl mx-auto">
          <section id="commitment" className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">Commitment to Accessibility</h2>
            <div className="border-t border-gray-300 mb-8"></div>
            <p className="text-lg text-gray-700">
              We are committed to making our website accessible to all users, including those with disabilities. We are continuously improving our website to ensure compliance with the Web Content Accessibility Guidelines (WCAG) 2.1.
            </p>
          </section>

          <section id="features" className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">Accessibility Features</h2>
            <div className="border-t border-gray-300 mb-8"></div>
            <p className="text-lg text-gray-700">
              Our website includes the following features to enhance accessibility:
            </p>
            <ul className="list-disc list-inside text-gray-700 mt-4">
              <li>Keyboard navigation support for all interactive elements.</li>
              <li>Screen reader compatibility for visually impaired users.</li>
              <li>High-contrast mode for better readability.</li>
              <li>Alt text for all images and visual content.</li>
              <li>Consistent and logical page structure with clear headings.</li>
            </ul>
          </section>

          <section id="feedback" className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">Feedback and Contact Information</h2>
            <div className="border-t border-gray-300 mb-8"></div>
            <p className="text-lg text-gray-700">
              We welcome feedback on the accessibility of our website. If you encounter any barriers or have suggestions for improvement, please contact us:
            </p>
            <ul className="list-disc list-inside text-gray-700 mt-4">
              <li>Email: <a href="mailto:accessibility@emoticontech.com" className="text-blue-500 hover:underline">accessibility@emoticontech.com</a></li>
              <li>Phone: (123) 456-7890</li>
            </ul>
          </section>

          <section id="legal" className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">Legal Compliance</h2>
            <div className="border-t border-gray-300 mb-8"></div>
            <p className="text-lg text-gray-700">
              This accessibility statement is in compliance with the Americans with Disabilities Act (ADA) and other applicable accessibility regulations. We regularly review and update our website to enhance its accessibility features.
            </p>
          </section>
        </main>
      </div>
    </>
  );
}


// .text-3xl {
//   margin-left: 20px;
//   font-size: 5.875rem;
//   line-height: 2.25rem;
// }