import Image from 'next/image';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Safeer Ahmad Tahir
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Frontend Developer | Chenab Nagar, Pakistan | Phone: 0334-4596581 | Email: safeerahmadtahir25@gmail.com
          </p>
        </div>

        {/* Profile & Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-semibold text-gray-900">About Me</h2>
            <p className="text-gray-700 leading-relaxed">
              I am a passionate Frontend Developer with strong hands-on practice in modern web technologies. I have completed a 3-month course from Nasir High School and have built 100+ practice projects. I have a basic understanding of n8n automation.
              <br /><br />
              My goal is to create modern, responsive, and user-friendly digital experiences using Next.js, React, TypeScript, and Tailwind CSS. I believe in writing clean, reusable code and maintaining well-structured project architecture for long-term success.
            </p>

            {/* Education Section */}
            <div className="space-y-2 text-gray-800 font-medium">
              <p><strong>Education:</strong> 12th Pass – Nusrat Jehan Boys College</p>
              <p><strong>Course:</strong> Frontend Development (3 Months) – Nasir High School</p>
              <p><strong>Languages:</strong> Urdu, Punjabi, English</p>
            </div>
          </div>

          <div className="relative h-96 rounded-lg overflow-hidden shadow-lg animate-fade-in-delayed">
            <Image
              fill
              src="/meri.jpg"
              alt="Developer profile"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Skills */}
        <div className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6 text-center">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-6 rounded-lg shadow-md animate-fade-in">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Technical Skills</h3>
              <p className="text-gray-700">
                 React.js, Next.js, TypeScript, Tailwind CSS, Git & GitHub, basic n8n automation
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md animate-fade-in-delayed">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Soft Skills</h3>
              <p className="text-gray-700">
                Fast Learner, Problem Solving, Self-Motivated, Good Communication
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md animate-fade-in">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Projects</h3>
              <p className="text-gray-700">
                100+ practice projects on GitHub including personal websites, portfolios, landing pages, and UI experiments.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-md text-center animate-fade-in">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation</h3>
            <p className="text-gray-600">Using modern technologies to create exceptional results.</p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md text-center animate-fade-in-delayed">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Community</h3>
            <p className="text-gray-600">Fostering collaboration and strong relationships.</p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md text-center animate-fade-in">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality</h3>
            <p className="text-gray-600">Committed to excellence in everything I do.</p>
          </div>
        </div>

        {/* GitHub & Portfolio Links at the END */}
        <div className="text-center mt-12">
          <h2 className="text-2xl font-semibold mb-4">Portfolio & Projects</h2>
          <p className="text-gray-700 mb-2">
            <a href="https://github.com/Safeerahmadtahir" target="_blank" className="text-blue-600 hover:underline">GitHub</a>
          </p>
          <p className="text-gray-700">
            <a href="https://vercel.com/safeer-ahmad-tahir-s-projects" target="_blank" className="text-blue-600 hover:underline">Vercel Portfolio</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
