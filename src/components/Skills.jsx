
import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Wrench,
  Terminal,
  Layers,
  ArrowUpRight,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive interfaces.",
    icon: Code2,
    skills: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    description: "Developing scalable APIs and application logic.",
    icon: Server,
    skills: ["Java", "Spring Boot", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database & Storage",
    description: "Working with data and database systems.",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Supabase", "SQL"],
  },
  {
    title: "Tools & Workflow",
    description: "Development, deployment and collaboration.",
    icon: Wrench,
    skills: ["Git", "GitHub", "Jenkins", "Docker", "Postman"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

function Skills() {
  return (
    <section
      id="skills"
      className="relative py-28 px-6 sm:px-12 lg:px-24 text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-[2px] bg-cyan-400" />
            <span className="text-cyan-400 text-sm uppercase tracking-[0.25em] font-semibold">
              What I work with
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Technical{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Skills.
                </span>
              </h2>

              <p className="text-gray-400 mt-5 max-w-xl text-base sm:text-lg leading-relaxed">
                Technologies and tools I use to turn ideas into
                functional, scalable and reliable applications.
              </p>
            </div>

            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <Layers size={18} className="text-cyan-400" />
              <span>Full Stack Development</span>
            </div>
          </div>
        </motion.div>

        {/* Skill cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl
                border border-white/[0.08] bg-white/[0.03]
                p-7 sm:p-8 backdrop-blur-xl
                hover:border-cyan-400/30 hover:bg-white/[0.05]
                transition-colors duration-300"
              >
                {/* Hover glow */}
                <div className="absolute -top-20 -right-20
                  w-48 h-48 rounded-full bg-cyan-500/[0.07]
                  blur-3xl opacity-0 group-hover:opacity-100
                  transition-opacity duration-500" />

                <div className="relative z-10">

                  {/* Icon and index */}
                  <div className="flex items-center justify-between mb-7">
                    <div className="w-12 h-12 rounded-xl
                      bg-cyan-400/10 border border-cyan-400/10
                      flex items-center justify-center
                      text-cyan-400 group-hover:scale-110
                      transition-transform duration-300">
                      <Icon size={23} />
                    </div>

                    <span className="text-gray-600 font-mono text-sm">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-semibold mb-2
                    group-hover:text-cyan-300 transition-colors">
                    {group.title}
                  </h3>

                  <p className="text-gray-500 text-sm mb-7">
                    {group.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-2 rounded-lg text-sm
                        text-gray-300 bg-white/[0.04]
                        border border-white/[0.06]
                        group-hover:border-cyan-400/20
                        transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-end mt-6 text-gray-600
                    group-hover:text-cyan-400 transition-colors">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex items-center gap-3 text-gray-500 text-sm"
        >
          <Terminal size={18} className="text-cyan-400" />
          <p>
            Always learning, experimenting and exploring new technologies.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
