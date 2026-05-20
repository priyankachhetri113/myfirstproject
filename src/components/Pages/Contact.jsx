import React from 'react'

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 via-indigo-800 to-purple-900 flex items-center justify-center px-6 py-10">
      
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        
        {/* Left Section */}
        <div className="p-10 text-white bg-gradient-to-b from-indigo-700 to-blue-900 flex flex-col justify-center">
          <h1 className="text-5xl font-bold mb-6">
            Contact Us
          </h1>

          <p className="text-lg text-gray-200 mb-8 leading-7">
            Have any questions or project ideas? 
            Feel free to contact our IT company. 
            We are always ready to help you with 
            web development, apps, and digital solutions.
          </p>

          <div className="space-y-4">
            <div>
              <h2 className="font-semibold text-xl">📍 Address</h2>
              <p className="text-gray-300">Kathmandu, Nepal</p>
            </div>

            <div>
              <h2 className="font-semibold text-xl">📞 Phone</h2>
              <p className="text-gray-300">+977 98XXXXXXXX</p>
            </div>

            <div>
              <h2 className="font-semibold text-xl">📧 Email</h2>
              <p className="text-gray-300">info@techcompany.com</p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="p-10 bg-white">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Send Message
          </h2>

          <form className="space-y-6">
            
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-700 hover:bg-indigo-800 text-white py-3 rounded-xl text-lg font-semibold transition duration-300"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </div>
  )
}

export default Contact