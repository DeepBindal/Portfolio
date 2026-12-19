
import React from "react";
import {
  ArrowUpRight,
  ExternalLink,  
  FolderCode,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";

function ProjectCard({ project, index, featured = false }) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl
      border border-white/[0.08] bg-[#11151f]
      hover:border-cyan-400/30 transition-all duration-300
      ${featured ? "grid grid-cols-1 lg:grid-cols-2" : "flex flex-col"}`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden bg-[#0b1019]
        ${featured ? "min-h-[260px] lg:min-h-[390px]" : "aspect-[16/10]"}`}
      >
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="w-full h-full absolute inset-0 object-cover
          transition-transform duration-700 ease-out
          group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t
          from-black/40 via-transparent to-transparent" />

        <span className="absolute top-4 left-4 px-3 py-1.5
          rounded-full bg-black/60 backdrop-blur-md
          border border-white/10 text-xs text-gray-200">
          {String(index + 1).padStart(2, "0")}
          {featured ? " · Featured" : " · Project"}
        </span>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title}`}
            className="absolute top-4 right-4 w-10 h-10
            flex items-center justify-center rounded-full
            bg-black/60 backdrop-blur-md border border-white/10
            text-white hover:bg-cyan-500 transition-colors"
          >
            <ArrowUpRight size={20} />
          </a>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col p-6 sm:p-7 lg:p-8">
        <div className="flex items-center gap-2 text-cyan-400 mb-4">
          <FolderCode size={17} />
          <span className="text-xs font-semibold tracking-[0.18em] uppercase">
            {featured ? "Featured Work" : "Selected Work"}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-white
          tracking-tight mb-3 group-hover:text-cyan-300
          transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm sm:text-base
          leading-7 mb-6">
          {project.description}
        </p>

        {/* Tech Stack */}
        {project.techStack?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-7">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-md
                bg-white/[0.04] border border-white/[0.07]
                text-gray-300 text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="flex items-center gap-5 mt-auto pt-2">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2
              text-sm font-semibold text-cyan-400
              hover:text-cyan-300 transition-colors"
            >
              Live Demo
              <ExternalLink size={16} />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2
              text-sm font-medium text-gray-400
              hover:text-white transition-colors"
            >
              <FaGithub size={17} />
              Source Code
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
