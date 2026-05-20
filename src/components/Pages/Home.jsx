import React from 'react'

export const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-black via-gray-900 to-black text-white">

      {/* Hero Section */}
      <div className="flex flex-col justify-center items-center text-center px-6 py-28">
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Welcome to <span className="text-blue-500">TechVision</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-8 mb-8">
          We create modern websites, powerful applications, 
          and innovative digital solutions for businesses worldwide.
        </p>

        <div className="flex gap-5 flex-wrap justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full text-lg font-semibold transition duration-300">
            Get Started
          </button>

          <button className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-full text-lg font-semibold transition duration-300">
            Learn More
          </button>
        </div>
      </div>

      {/* Services Section */}
      <div className="px-8 md:px-20 py-16">
        
        <h2 className="text-4xl font-bold text-center mb-14">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-gray-800 p-8 rounded-3xl shadow-lg hover:scale-105 transition duration-300">
            <div className="text-5xl mb-5">💻</div>
            <h3 className="text-2xl font-bold mb-4">
              Web Development
            </h3>
            <p className="text-gray-300 leading-7">
              Modern responsive websites using React, Tailwind CSS,
              and the latest technologies.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-800 p-8 rounded-3xl shadow-lg hover:scale-105 transition duration-300">
            <div className="text-5xl mb-5">📱</div>
            <h3 className="text-2xl font-bold mb-4">
              App Development
            </h3>
            <p className="text-gray-300 leading-7">
              Android and iOS mobile applications with smooth
              performance and beautiful UI design.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-800 p-8 rounded-3xl shadow-lg hover:scale-105 transition duration-300">
            <div className="text-5xl mb-5">☁️</div>
            <h3 className="text-2xl font-bold mb-4">
              Cloud Solutions
            </h3>
            <p className="text-gray-300 leading-7">
              Secure cloud hosting, database management,
              and scalable business solutions.
            </p>
          </div>

        </div>
      </div>

      {/* Footer Section */}
      <div className="text-center py-8 border-t border-gray-700">
        <p className="text-gray-400">
          © 2026 TechVision IT Company. All Rights Reserved.
        </p>
      </div>

    </div>
  )
}