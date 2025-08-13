import React from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

export default function ContactUs() {
  return (
    <section className="bg-gray-900 text-white py-16 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Left Side: Contact Info */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-300 mb-6">
            Have a question or just want to say hello? Fill out the form, and
            I’ll get back to you as soon as possible.
          </p>

          <div className="space-y-4">
            <p className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-blue-400" /> 
              <span className="font-semibold">Location:</span> Abbottabad, Pakistan
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope className="text-blue-400" /> 
              <span className="font-semibold">Email:</span> example@email.com
            </p>
            <p className="flex items-center gap-2">
              <FaPhone className="text-blue-400" /> 
              <span className="font-semibold">Phone:</span> +92 300 1234567
            </p>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="bg-gray-800 p-8 rounded-lg shadow-lg">
          <form className="space-y-6">
            <div>
              <label className="block mb-2 font-semibold">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">Email</label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">Message</label>
              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white focus:ring-2 focus:ring-blue-500 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 py-2 px-4 rounded-lg font-bold"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
