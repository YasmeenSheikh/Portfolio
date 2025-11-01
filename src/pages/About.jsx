import React from "react";
import avatar from "../assets/avatar.jpg";

const About = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white flex flex-col items-center justify-center px-6 md:px-16 pt-28">
      <h2 className="text-4xl font-bold mb-10 text-center">About Me</h2>
      <div className="max-w-5xl flex flex-col md:flex-row items-center gap-12">
        <img
          src={avatar}
          alt="Developer"
          className="w-56 md:w-64 lg:w-72 rounded-full shadow-lg"
        />
        <div className="space-y-6 text-gray-300 text-center md:text-left">
          <p className="text-lg">
            I'm a frontend developer who loves building visually appealing and
            user-friendly web applications. I focus on writing clean,
            maintainable code using modern technologies.
          </p>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold">Frontend Developer</h3>
              <p>Experience in building responsive and optimized websites.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">UI Designer</h3>
              <p>Designing clean, user-centric layouts and landing pages.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
