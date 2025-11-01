import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="min-h-screen pt-20 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white flex items-center justify-center px-6 py-16">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-start justify-between gap-10">
        {/* Left: Contact Links */}
        <div className="flex-1 flex flex-col justify-center items-center md:items-start space-y-6">
          <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-300 max-w-md mb-6 text-center md:text-left">
            Whether you have a question, a project idea, or just want to say hi
            — my inbox is always open.
          </p>

          <div className="flex flex-col space-y-5">
            <a
              href="mailto:yasmeen@example.com"
              className="flex items-center gap-4 text-lg text-gray-200 hover:text-white transition"
            >
              <FaEnvelope size={22} />
              <span>yy747864@gmail.com</span>
            </a>

            <a
              href="https://github.com/YasmeenSheikh"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 text-lg text-gray-200 hover:text-white transition"
            >
              <FaGithub size={22} />
              <span>github.com/Yasmeen</span>
            </a>

            <a
              href="https://www.linkedin.com/in/yasmeensheikh?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 text-lg text-gray-200 hover:text-white transition"
            >
              <FaLinkedin size={22} />
              <span>linkedin.com/in/Yasmeen</span>
            </a>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="flex-1 bg-gradient-to-br from-gray-800 to-gray-700 p-8 rounded-2xl shadow-xl">
          <h3 className="text-2xl font-semibold mb-6 text-center md:text-left">
            Send a Message
          </h3>
          <form className="space-y-5">
            <div>
              <label className="block text-sm mb-2 text-gray-300">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:border-gray-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-300">Email</label>
              <input
                type="email"
                placeholder="Your email"
                className="w-full p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:border-gray-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-300">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Your message"
                className="w-full p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:border-gray-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-gray-700 to-gray-600 rounded-full text-white font-semibold hover:from-gray-600 hover:to-gray-500 transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
