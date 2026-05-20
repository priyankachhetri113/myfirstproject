import React from "react";

const About = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6 bg-gradient-to-r from-blue-900 via-purple-900 to-black">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Welcome to TechNova Solutions
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mb-8">
          We build modern websites, scalable software, and innovative digital
          solutions for businesses around the world.
        </p>

        <button className="bg-blue-500 hover:bg-blue-600 transition px-8 py-3 rounded-full text-lg font-semibold shadow-lg">
          Explore More
        </button>
      </section>

      {/* About Company */}
      <section className="py-20 px-8 md:px-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
              alt="team"
              className="rounded-2xl shadow-2xl"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6 text-blue-400">
              About Our Company
            </h2>

            <p className="text-gray-300 leading-8 mb-6">
              TechNova Solutions is a leading IT company focused on creating
              powerful digital experiences. Our expert developers, designers,
              and engineers work together to deliver world-class software
              solutions.
            </p>

            <p className="text-gray-400 leading-8">
              We specialize in web development, mobile apps, cloud computing,
              cybersecurity, and AI-powered technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-900 py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-14 text-blue-400">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          
          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">
              Web Development
            </h3>

            <p className="text-gray-400">
              Modern responsive websites using React, Node.js, and latest
              technologies.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">
              Mobile Apps
            </h3>

            <p className="text-gray-400">
              Android and iOS applications with smooth performance and elegant
              design.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">
              Cloud Solutions
            </h3>

            <p className="text-gray-400">
              Secure and scalable cloud infrastructure for businesses and
              startups.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-8">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          
          <div className="bg-gray-900 p-8 rounded-xl">
            <h2 className="text-5xl font-bold text-blue-400">250+</h2>
            <p className="text-gray-400 mt-3">Projects Completed</p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl">
            <h2 className="text-5xl font-bold text-blue-400">120+</h2>
            <p className="text-gray-400 mt-3">Happy Clients</p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl">
            <h2 className="text-5xl font-bold text-blue-400">50+</h2>
            <p className="text-gray-400 mt-3">Expert Developers</p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl">
            <h2 className="text-5xl font-bold text-blue-400">10+</h2>
            <p className="text-gray-400 mt-3">Years Experience</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 text-center border-t border-gray-800">
        <p className="text-gray-500">
          © 2026 TechNova Solutions. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
};

export default About;