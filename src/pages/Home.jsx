import avatar from "../assets/avatar.jpg";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="h-screen pt-8 bg-gradient-to-br from-black via-gray-900 to-gray-800 flex flex-col justify-center items-center text-white px-6 md:px-20 lg:px-40">
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-6xl">
        <div className="flex flex-col items-start space-y-6 md:w-1/2">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Hi, I'm <span className="text-gray-300">Yasmeen</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-md">
            I’m a Frontend Developer passionate about crafting modern and
            responsive websites that provide seamless user experiences.
          </p>
          <Link
            to="/contact"
            className="px-6 py-3 bg-gradient-to-r from-gray-700 to-gray-600 rounded-full text-white font-semibold hover:from-gray-600 hover:to-gray-500 transition-all duration-300 shadow-md"
          >
            Contact Me
          </Link>
        </div>

        <div className="mt-10 md:mt-0 md:w-1/2 flex justify-center">
          <img
            src={avatar}
            alt="Developer Avatar"
            className="w-64 sm:w-72 md:w-80 lg:w-96 rounded-full drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
