import React from "react";
import { RiRadioButtonFill } from "@remixicon/react"; // timeline dot
import EducationPic from "../../assets/images/Education icon.png"; // big symbol pic on right

const Education = () => {
  const educationData = [
    {
      degree: "Bachelors in Computer Science",
      institution: "Government College University Faisalabad",
      year: "2021 - 2025",
      details: "Focused on software engineering, web development, and AI."
    },
    {
      degree: "Intermediate in Computer Science",
      institution: "Punjab Group of Colleges",
      year: "2019 - 2021",
      details: "Studied core subjects including Mathematics, Physics, and Computer."
    },
    {
      degree: "Matriculation in Science",
      institution: "The Punjab School",
      year: "2017 - 2019",
      details: "Completed secondary education with distinction."
    }
  ];

  return (
    <section
      id="Education"
      className="text-white mt-20 bg-black shadow-xl mx-4 md:mx-20 bg-opacity-30 rounded-2xl p-8 md:p-12"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-10">
        {/* Left Side - Timeline */}
        <div className="w-full md:w-2/3">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center md:text-left">
            <span className="bg-gradient-to-r from-indigo-400 to-blue-500 bg-clip-text text-transparent">
              Education
            </span>
          </h2>

          <div className="relative border-l border-gray-700 ml-6">
            {educationData.map((edu, index) => (
              <div key={index} className="mb-12 ml-6 relative group">
                {/* Timeline Dot with Remix Icon */}
                <span className="absolute -left-9 flex items-center justify-center w-8 h-8 bg-indigo-600 rounded-full shadow-md">
                  <RiRadioButtonFill size={18} className="text-white" />
                </span>

                {/* Education Card */}
                <div
                  className="p-6 rounded-xl border border-gray-700 
                             bg-gradient-to-br from-gray-900/80 to-gray-800/60 
                             shadow-md hover:shadow-blue-500/30 
                             hover:scale-[1.02] transition duration-300"
                >
                  {/* Year Badge */}
                  <span className="absolute -top-3 right-3 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full shadow-md">
                    {edu.year}
                  </span>

                  <h3 className="text-lg md:text-xl font-bold text-indigo-400">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-300 font-medium">{edu.institution}</p>
                  <p className="mt-3 text-gray-400 text-sm md:text-base leading-relaxed">
                    {edu.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Big Symbol */}
        <div className="w-full md:w-1/3 flex justify-center md:justify-end">
          <img
            src={EducationPic}
            alt="Education Symbol"
            className="rounded-xl shadow-lg w-72 md:w-80 lg:w-96 object-contain 
                       hover:scale-105 hover:shadow-blue-500/40 transition duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default Education;
