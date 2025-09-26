import React from 'react'
import Container from '../shared/container'

const Contact = () => {
  return (
    <Container>



      <section className="py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left side: Info */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Get in <span className="text-indigo-600">Touch</span>
          </h2>
          <p className="text-gray-600 mb-6">
            Feel free to reach out anytime. I’m always open to discussing new
            projects, creative ideas, or opportunities to be part of your vision.
          </p>

          <div className="space-y-4">
            <p className="text-gray-700">
              👤 <span className="font-semibold">Name:</span> Rimon Boydho
            </p>
            <p className="text-gray-700">
              📧 <span className="font-semibold">Email:</span>{" "}
              <a
                href="mailto:rimonboydho7@gaim.com"
                className="text-indigo-600 hover:underline"
              >
                rimonboydho7@gaim.com
              </a>
            </p>
          </div>
        </div>

        {/* Right side: Contact Form */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Your Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-xl shadow hover:bg-indigo-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>

     

       
    </Container>
  )
}

export default Contact