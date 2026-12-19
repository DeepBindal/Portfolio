
import React from "react";
import { projects } from "../constants";
import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section
      id="portfolio"
      className="relative text-white py-24 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-cyan-400" />
            <span className="text-cyan-400 text-sm
              font-semibold uppercase tracking-[0.2em]">
              My Work
            </span>
          </div>

          <div className="flex flex-col md:flex-row
            md:items-end md:justify-between gap-5">

            <h2 className="text-4xl sm:text-5xl
              font-bold tracking-tight">
              Selected <span className="text-cyan-400">Projects.</span>
            </h2>

            <p className="text-gray-400 max-w-md
              text-sm sm:text-base leading-7">
              A collection of projects where I turn ideas
              into functional, scalable and user-friendly
              digital experiences.
            </p>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title || index}
              className={index === 0 ? "lg:col-span-2" : ""}
            >
              <ProjectCard
                project={project}
                index={index}
                featured={index === 0}
              />
            </div>
          ))}
        </div>

        {/* Bottom text */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            More projects and experiments coming soon.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Projects;
