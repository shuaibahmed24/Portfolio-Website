import React from "react";

const ProjectCard = ({ img, title, main }) => {
  return (
    <div className="flex flex-col w-80 p-5 rounded-2xl bg-blu bg-opacity-30 backdrop-blur-md shadow-lg shadow-blue-900/40 hover:shadow-blue-500/40 transition-transform transform hover:scale-105 duration-300">
      <img
        src={img}
        alt={title}
        className="w-full h-48 object-cover rounded-xl mb-4 border border-gray-700"
      />
      <h3 className="text-xl md:text-2xl font-bold text-indigo-400 mb-2 text-center">
        {title}
      </h3>
      <p className="text-gray-300 text-sm md:text-base mb-5 text-center leading-relaxed">
        {main}
      </p>
      <div className="flex justify-center">
        <a
          href="#"
          className="bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white py-2 px-6 rounded-3xl font-semibold transition-all shadow-md"
        >
          Demo
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
