import React from "react";
import ProjectCard from "./ProjectCard";
import software from "../../assets/images/software pic.jpg";
import service from "../../assets/images/service provider.jpeg";
import ecommerce from "../../assets/images/e commerce.jpeg";

const Project = () => {
  const projects = [
    {
      title: "Portfolio Website",
      main: "A modern, responsive portfolio built using React and TailwindCSS to showcase my skills, education, and experience.",
      img: software,
    },
    {
      title: "E-Commerce Store",
      main: "A simple full-stack store built with React, Node.js, and MySQL including authentication and product management.",
      img: ecommerce,
    },
    {
      title: "Service Connect",
      main: "A web platform that links users with nearby service providers like plumbers and electricians.Built with HTML, CSS, PHP, and MySQL for smooth booking and reliable service",
      img: service,
    },


   


  ];


  return (
    <section
      id="Projects"
      className="text-white mt-24 mb-24 bg-black bg-opacity-30 shadow-xl mx-4 md:mx-20 rounded-2xl p-8 md:p-12"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          <span className="bg-gradient-to-r from-indigo-400 to-blue-500 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        <div className="flex flex-wrap justify-center gap-10">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              img={project.img}
              title={project.title}
              main={project.main}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
