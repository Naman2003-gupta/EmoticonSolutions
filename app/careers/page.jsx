import Head from 'next/head';

// Example job data
const jobListings = [
  {
    id: 1,
    title: 'React Native Developer',
    department: 'Engineering',
    location: 'Chandigarh, India',
    description: 'We are looking for a skilled React Native Developer to join our team and work on exciting mobile applications. The ideal candidate will have experience building cross-platform applications using React Native and will be responsible for developing new features and maintaining existing code.',
    responsibilities: [
      'Develop and maintain high-quality mobile applications using React Native',
      'Collaborate with designers and backend developers to create seamless user experiences',
      'Write clean, efficient, and reusable code',
      'Conduct code reviews and ensure best practices are followed'
    ],
    requirements: [
      '2+ years of experience in mobile app development using React Native',
      'Strong understanding of React Native components and APIs',
      'Experience with RESTful APIs and third-party libraries',
      'Good problem-solving skills and attention to detail'
    ],
    benefits: [
      'Competitive salary and benefits package',
      'Flexible work hours and remote work options',
      'Opportunities for professional growth',
      'Health and wellness programs'
    ],
    applyLink: '#',
  },
  {
    id: 2,
    title: 'iOS Developer',
    department: 'Engineering',
    location: 'Chandigarh, India',
    description: 'As an iOS Developer, you will be responsible for developing and maintaining applications for Apple devices. You will work closely with our design and product teams to build user-friendly and high-performance iOS applications.',
    responsibilities: [
      'Design, build, and maintain high-performance iOS applications',
      'Collaborate with cross-functional teams to define and implement new features',
      'Troubleshoot and debug issues to ensure a seamless user experience',
      'Stay updated with the latest iOS development trends and technologies'
    ],
    requirements: [
      '3+ years of experience in iOS development using Swift or Objective-C',
      'Strong understanding of iOS frameworks and design principles',
      'Experience with Xcode and Git',
      'Ability to work independently and as part of a team'
    ],
    benefits: [
      'Competitive salary and benefits package',
      'Flexible work environment',
      'Opportunities for skill enhancement and career advancement',
      'Comprehensive health coverage'
    ],
    applyLink: '#',
  },
  {
    id: 3,
    title: 'React Web Developer',
    department: 'Engineering',
    location: 'Chandigarh, India',
    description: 'We are seeking a React Web Developer to join our team and work on building and maintaining our web applications. The ideal candidate will have strong experience with React.js and a passion for creating responsive and user-friendly web interfaces.',
    responsibilities: [
      'Develop and maintain web applications using React.js',
      'Work closely with designers to implement high-quality UI/UX',
      'Optimize applications for performance and scalability',
      'Participate in code reviews and contribute to team knowledge'
    ],
    requirements: [
      '2+ years of experience with React.js and front-end development',
      'Strong understanding of JavaScript, HTML, and CSS',
      'Experience with state management libraries (e.g., Redux)',
      'Familiarity with RESTful APIs and modern build tools'
    ],
    benefits: [
      'Competitive salary and benefits package',
      'Flexible working hours and remote options',
      'Professional development opportunities',
      'Health and wellness benefits'
    ],
    applyLink: '#',
  },
  // Add more job listings here if needed
];

export default function Careers() {
  return (
    <>
      <Head>
        <title>Careers - Emoticon Technologies</title>
      </Head>
      <div className="min-h-screen bg-gray-100 py-16 px-6 sm:px-12 lg:px-24">
        {/* Header Section */}
        <header className="max-w-4xl mx-auto mb-16 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Careers</h1>
          <p className="text-lg text-gray-700">
            We’re always looking for talented individuals to join our growing team. Explore our current job openings and see how you can make a difference at Emoticon Technologies.
          </p>
        </header>

        {/* Job Listings Section */}
        <main className="max-w-4xl mx-auto">
          {jobListings.map((job) => (
            <section key={job.id} className="mb-16 pb-8 border-b border-gray-300">
              <h2 className="text-4xl font-semibold text-gray-900 mb-2">{job.title}</h2>
              <div className="flex flex-col md:flex-row md:justify-between mb-4 text-gray-600">
                <span><strong>Department:</strong> {job.department}</span>
                <span><strong>Location:</strong> {job.location}</span>
              </div>
              <p className="text-lg text-gray-700 mb-4">{job.description}</p>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Responsibilities:</h3>
              <ul className="list-disc list-inside text-gray-700 mb-4">
                {job.responsibilities.map((resp, index) => (
                  <li key={index}>{resp}</li>
                ))}
              </ul>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Requirements:</h3>
              <ul className="list-disc list-inside text-gray-700 mb-4">
                {job.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Benefits:</h3>
              <ul className="list-disc list-inside text-gray-700 mb-4">
                {job.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
              <a
                href={job.applyLink}
                className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition duration-200"
              >
                Apply Now
              </a>
            </section>
          ))}
        </main>
      </div>
    </>
  );
}
