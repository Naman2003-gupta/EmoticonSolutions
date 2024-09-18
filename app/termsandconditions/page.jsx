import Head from 'next/head';

export default function TermsConditions() {
  return (
    <>
      <Head>
        <title>Terms & Conditions - Emoticon Technologies</title>
      </Head>
      <div className="min-h-screen bg-white py-16 px-6 sm:px-12 lg:px-24">
        {/* Header Section */}
        <header className="max-w-4xl mx-auto mb-20 text-center">
          <h1 className="text-4xl font-semibold text-gray-900 mb-4">
            Terms & Conditions
          </h1>
          <p className="text-lg text-gray-600">
            Please read our Terms & Conditions carefully before using our services.
          </p>
        </header>

        {/* Content Sections */}
        <main className="max-w-3xl mx-auto space-y-16">
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Introduction</h2>
            <div className="border-t border-gray-300 mb-8"></div>
            <p className="text-gray-700">
              These Terms & Conditions govern your use of our website and services. By accessing our website, you accept these terms in full. If you disagree with any part of these terms, you must not use our website.
            </p>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Intellectual Property Rights</h2>
            <div className="border-t border-gray-300 mb-8"></div>
            <p className="text-gray-700">
              All content on this website, including text, graphics, logos, and images, is the property of Emoticon Technologies. You may not reproduce, distribute, or create derivative works without our express written consent.
            </p>
          </section>

          {/* User Responsibilities */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. User Responsibilities</h2>
            <div className="border-t border-gray-300 mb-8"></div>
            <p className="text-gray-700">
              Users are expected to use our services responsibly. Any misuse, including illegal activities, spamming, or violating the rights of others, will result in termination of access.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Limitation of Liability</h2>
            <div className="border-t border-gray-300 mb-8"></div>
            <p className="text-gray-700">
              Emoticon Technologies will not be liable for any damages arising from the use or inability to use our services, including direct, indirect, incidental, or consequential damages.
            </p>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Changes to Terms</h2>
            <div className="border-t border-gray-300 mb-8"></div>
            <p className="text-gray-700">
              We may revise these terms at any time without notice. By using this website, you agree to be bound by the current version of these Terms & Conditions.
            </p>
          </section>

          {/* Contact Information */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Contact Information</h2>
            <div className="border-t border-gray-300 mb-8"></div>
            <p className="text-gray-700">
              For any questions about these Terms & Conditions, please contact us at <a href="mailto:contact@emoticontech.com" className="text-blue-500 hover:underline">contact@emoticontech.com</a>.
            </p>
          </section>
        </main>
      </div>
    </>
  );
}
