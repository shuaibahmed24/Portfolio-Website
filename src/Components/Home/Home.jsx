import React from "react";
import mypic from "../../assets/images/coverpic.jpg";
import TextChange from "../TextChange";

const Home = () => {
  return (
    <section
      id="home"
      className="text-white flex flex-col-reverse md:flex-row w-full justify-between items-center p-10 md:p-20"
    >
      {/* Left Content */}
      <div className="md:w-2/4 md:pt-10 space-y-6">
        <h1 className="text-3xl md:text-6xl font-bold leading-tight tracking-tighter">
          <TextChange />
        </h1>

        <p className="text-sm md:text-lg tracking-tight text-justify text-gray-300">
          I am a Final Year Computer Science undergraduate with a strong
          interest in web development. Skilled in designing & developing
          responsive, user-friendly websites using modern web technologies.
          Dedicated to learning, improving & contributing to innovative
          digital solutions.
        </p>

        <div className="flex gap-4">
          <button className="mt-4 text-white text-sm md:text-lg py-2 px-6 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-full bg-[#465697]">
            Contact Me
          </button>
         
        </div>
      </div>

      {/* Right Image */}
      <div className="relative flex justify-center items-center">
  <div className="p-[4px] rounded-full bg-gradient-to-r from-[#465697] via-blue-500 to-purple-600">
    <img
      className="w-60 h-60 md:w-80 md:h-80 rounded-full shadow-2xl object-cover object-top"
      src={mypic}
      alt="profile"
    />
  </div>
</div>

    </section>
  );
};

export default Home;
