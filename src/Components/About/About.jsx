import React from "react";
import { RiArrowRightSLine } from "@remixicon/react"; // ✅ import Remix arrow
import AboutImg from "../../assets/images/mypic.jpg";

const About = () => {
  const aboutItems = [
    {
      title: "Frontend Developer",
      desc: "I create clean, responsive, and user-friendly interfaces using HTML, CSS, JavaScript, and React. My focus is on building modern designs that are fast, accessible, and work seamlessly across devices.",
    },
    {
      title: "Tech Enthusiast",
      desc: "Technology constantly inspires me to learn and grow. I enjoy exploring new frameworks, experimenting with modern design tools, and staying updated with the latest web trends to build smarter and faster solutions.",
    },
    {
      title: "Innovator at Heart",
      desc: "I believe innovation begins with curiosity. Every project I create reflects my drive to bring unique ideas to life, solve real-world problems, and keep improving through creativity and consistency.",
    },
  ];

  return (
    <section
      id="About"
      className="text-white overflow-hidden bg-black shadow-xl mx-4 md:mx-20 bg-opacity-30 rounded-2xl p-8 md:p-12 mt-20"
    >
      <div className="md:flex items-center gap-12">
        {/* Left - Image */}
        <div className="flex justify-center md:w-1/2 mb-8 md:mb-0">
          <img
            className="rounded-2xl shadow-lg md:h-96 w-full max-w-sm object-cover hover:scale-105 hover:shadow-indigo-500/30 transition duration-300"
            src={AboutImg}
            alt="About me"
          />
        </div>

        {/* Right - Content */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-400 mb-8 text-center md:text-left">
            About Me
          </h2>

          <ul className="space-y-8">
            {aboutItems.map((item, index) => (
              <li
                key={index}
                className="flex gap-4 items-start group cursor-pointer"
              >
                {/* ✅ Animated Arrow */}
                <RiArrowRightSLine
                  className="text-indigo-400 w-7 h-7 mt-1 flex-shrink-0 transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-110"
                />

                <span>
                  <h3 className="text-lg md:text-xl font-semibold text-indigo-300 group-hover:text-indigo-400 transition">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-300 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
