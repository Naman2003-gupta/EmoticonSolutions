import Head from 'next/head';

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - Emoticon Technologies</title>
      </Head>
      <div className="min-h-screen bg-gray-100 py-16 px-6 sm:px-8 lg:px-16">
        {/* Hero Section */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Your privacy is our priority. Learn how we collect, use, and protect your information at Emoticon Technologies.
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#1993B3] to-[#1993B3] rounded-lg shadow-lg transform -rotate-3"></div>
            <div className="relative bg-[#FBA717] py-16 px-12 rounded-lg shadow-lg transform rotate-3 text-blacktext">
              <p className="text-lg text-gray-800">
                We value your trust and are committed to safeguarding your privacy. This policy outlines the information we collect and how it is utilized.
              </p>
            </div>
          </div>
        </div>

        {/* Privacy Policy Content */}
        <div className="max-w-4xl mx-auto space-y-16">
          <section>
            <h2 className="text-3xl font-semibold text-gray-900 mb-6 border-b-2 border-gray-200 pb-2">1. Information We Collect</h2>
            <p className="text-gray-700 leading-relaxed">
              We may collect personal information such as your name, email address, phone number, and other details when you interact with our services,
              including when you use our websites, mobile applications, or contact us for support.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-gray-900 mb-6 border-b-2 border-gray-200 pb-2">2. How We Use Your Information</h2>
            <p className="text-gray-700 leading-relaxed">
              The information we collect is used to provide and improve our services, communicate with you, and ensure a seamless experience.
              We do not sell or share your personal information with third parties for their marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-gray-900 mb-6 border-b-2 border-gray-200 pb-2">3. Data Security</h2>
            <p className="text-gray-700 leading-relaxed">
              We take data security seriously and implement various measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-gray-900 mb-6 border-b-2 border-gray-200 pb-2">4. Changes to This Policy</h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this Privacy Policy from time to time. Changes will be posted on this page, and we encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold text-gray-900 mb-6 border-b-2 border-gray-200 pb-2">5. Contact Us</h2>
            <p className="text-gray-700 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at <a href="mailto:contact@emoticontech.com" className="text-blue-600 hover:text-blue-800 underline">contact@emoticontech.com</a>.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
