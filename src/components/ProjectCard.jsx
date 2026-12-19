
import React from "react";
import { projects } from "../constants";
import {
  ArrowUpRight,
  ExternalLink,
  Code2,
} from "lucide-react";
import { BsGithub } from "react-icons/bs";

export default function ProjectCard() {
  return (
    <div className="w-full max-w-7xl mx-auto px-5 space-y-8">
      {projects.map((project, index) => (
        <article
          key={project.title || index}
          className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12
          items-center p-5 sm:p-8 lg:p-10 rounded-3xl
          border border-white/[0.08] bg-white/[0.025]
          hover:border-cyan-400/25 hover:bg-white/[0.04]
          transition-colors duration-300"
        >
          {/* Project Image */}
          <div
            className={`relative overflow-hidden rounded-2xl
            border border-white/10 bg-[#111827]
            ${index % 2 !== 0 ? "lg:order-2" : ""}`}
          >
            <div className="absolute inset-0 bg-gradient-to-tr
              from-cyan-500/10 to-transparent z-10
              pointer-events-none" />

            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              className="w-full aspect-[16/10] object-cover
              transition-transform duration-500
              group-hover:scale-[1.02]"
            />

            <div className="absolute top-4 left-4 z-20">
              <span className="px-3 py-1.5 rounded-full
                bg-black/60 backdrop-blur-md text-white
                text-xs border border-white/10">
                Project 0{index + 1}
              </span>
            </div>
          </div>

          {/* Project Details */}
          <div
            className={`flex flex-col items-start
            ${index % 2 !== 0 ? "lg:order-1" : ""}`}
          >
            <div className="flex items-center gap-2 mb-5">
              <Code2 size={17} className="text-cyan-400" />
              <span className="text-cyan-400 uppercase
                tracking-[0.2em] text-xs font-semibold">
                Featured Project
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl lg:text-5xl
              font-bold text-white tracking-tight mb-5">
              {project.title}
            </h3>

            <p className="text-gray-400 text-base sm:text-lg
              leading-relaxed mb-7">
              {project.description}
            </p>

            {/* Technology tags */}
            {project.techStack?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-2 rounded-lg
                    bg-white/[0.05] border border-white/[0.08]
                    text-gray-300 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2
                px-5 py-3 rounded-xl
                bg-gradient-to-r from-cyan-500 to-blue-600
                text-white font-medium text-sm
                hover:brightness-110 transition"
              >
                Live Preview
                <ExternalLink size={17} />
              </a>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2
                  px-5 py-3 rounded-xl
                  border border-white/15 bg-white/[0.03]
                  text-gray-300 font-medium text-sm
                  hover:bg-white/10 transition"
                >
                  <BsGithub size={17} />
                  Source Code
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
