import React from "react";
import { RiHtml5Fill, RiCss3Fill, RiJavascriptFill } from "@remixicon/react";

import google from "../../assets/images/google icon.png";
import amazon from "../../assets/images/amazon icon.png";
import netflix from "../../assets/images/netflix icon.png";
import php from "../../assets/images/php icon.png";
import python from "../../assets/images/python icon.png";
import mysql from "../../assets/images/mysql icon.png";
import react from "../../assets/images/react icon.png";

const Experience = () => {
  const skills = [
    { icon: <RiHtml5Fill color="#E34F26" size={40} />, name: "HTML" },
    { icon: <RiCss3Fill color="#1572b6" size={40} />, name: "CSS" },
    { icon: <img src={react} alt="React" width={40} height={40} />, name: "React" },
    { icon: <RiJavascriptFill color="#F7DF1E" size={40} />, name: "JavaScript" },
    { icon: <img src={python} alt="Python" width={40} height={40} />, name: "Python" },
    { icon: <img src={php} alt="PHP" width={40} height={40} />, name: "PHP" },
    { icon: <img src={mysql} alt="MySQL" width={40} height={40} />, name: "MySQL" },
  ];

  const experiences = [
    {
      company: "Dunya Consultant",
      role: "IT Consultant",
      period: "May 2025",
      logo: google,
      details: ["Worked as IT consultant", "Provided tech solutions"],
    },
    {
      company: "Kitaas College",
      role: "Social Media Assistan",
      period: "June 2025-Aug 2025",
      logo: netflix,
      details: ["Managed social media", "Created engaging content"],
    },
    {
      company: "DevTech Solutions",
      role: "Frontend Developer",
      period: "Present",
      logo: amazon,
      details: ["Developed user interfaces", "Collaborated with design team"],
    },
  ];

  return (
    <section id="Experience" className="text-white mt-20 bg-black shadow-xl mx-4 md:mx-20 bg-opacity-30 rounded-2xl p-8 md:p-12"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
        <span className="bg-gradient-to-r from-indigo-400 to-blue-500 bg-clip-text text-transparent">
          Skills & Experience
        </span>
      </h2>

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-16 items-start justify-between">
        {/* Skills Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-8 w-full lg:w-2/5">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center p-4 bg-gray rounded-xl hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/30 transition duration-300"
            >
              <span className="mb-2">{skill.icon}</span>
              <p className="text-white text-sm font-medium">{skill.name}</p>
            </div>
          ))}
        </div>

        {/* Work Experience */}
        <div className="flex flex-col gap-8 w-full lg:w-3/5">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="relative flex items-start gap-6 p-6 bg-zinc bg-opacity-50 border-l-4 border-indigo-500 rounded-xl shadow-lg hover:shadow-blue-500/20 transition duration-300"
            >
              <img
                src={exp.logo}
                alt={exp.company}
                className="w-12 h-12 object-contain rounded-md bg-white p-1"
              />
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-indigo-400">
                  {exp.role}, {exp.company}
                </h3>
                <p className="text-gray-400 text-sm italic">{exp.period}</p>
                <ul className="mt-2 text-gray-300 text-sm list-disc pl-5">
                  {exp.details.map((d, idx) => (
                    <li key={idx}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
