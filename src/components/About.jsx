import React from "react";
import {
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  MapPin,
  ArrowUpRight,
  Terminal,
  Coffee,
} from "lucide-react";

const highlights = [
  {
    icon: BriefcaseBusiness,
    title: "Professional Experience",
    value: "Software Developer at TCS",
  },
  {
    icon: Code2,
    title: "Development Focus",
    value: "Full Stack & Backend Development",
  },
  {
    icon: GraduationCap,
    title: "Education",
    value: "B.Tech in Electronics & Communication",
  },
  {
    icon: MapPin,
    title: "Based In",
    value: "Delhi NCR, India",
  },
];

const technologies = [
  "Java",
  "Spring Boot",
  "JavaScript",
  "React",
  "Node.js",
  "SQL",
  "Tailwind CSS",
  "Git",
];

export default function About() {
  return (
    <section id="about" className="relative text-white py-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-cyan-400" />
            <span
              className="text-cyan-400 text-sm font-semibold
              uppercase tracking-[0.2em]"
            >
              Get to know me
            </span>
          </div>

          <h2
            className="text-4xl sm:text-5xl
            font-bold tracking-tight"
          >
            About <span className="text-cyan-400">Me.</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Introduction */}
          <div className="lg:col-span-3">
            <h3
              className="text-2xl sm:text-3xl font-semibold
              leading-snug mb-7"
            >
              Building things for the web,
              <span className="text-cyan-400">
                {" "}
                solving problems through code.
              </span>
            </h3>

            <div
              className="space-y-5 text-gray-400
              text-base leading-8"
            >
              <p>
                Hey! I'm{" "}
                <span className="text-white font-semibold">Deep Bindal</span>, a
                Software Developer passionate about building practical, scalable
                and user-friendly applications.
              </p>

              <p>
                Currently, I'm working at
                <span className="text-white font-medium">
                  {" "}
                  Tata Consultancy Services
                </span>
                , contributing to the Saudi National Bank project on TCS BaNCS.
                My work involves developing features, resolving production
                issues and working with technologies like Java, Spring Boot and
                SQL.
              </p>

              <p>
                Before this, I worked on real-world web applications, gaining
                hands-on experience with React, JavaScript, Node.js and modern
                frontend technologies. I enjoy taking ideas from concept to
                implementation and building products that solve actual problems.
              </p>

              <p>
                I'm continuously exploring new technologies, strengthening my
                problem-solving skills and expanding my knowledge of backend
                engineering and emerging areas like AI.
              </p>
            </div>

            {/* Tech Stack */}
            <div className="mt-9">
              <div className="flex items-center gap-2 mb-5">
                <Terminal size={18} className="text-cyan-400" />
                <h4 className="font-semibold text-white">
                  Technologies I Work With
                </h4>
              </div>

              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-lg
                    bg-white/[0.04] border border-white/[0.08]
                    text-gray-300 text-sm
                    hover:border-cyan-400/40
                    hover:text-cyan-300 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Highlights */}
          <div className="lg:col-span-2">
            <div
              className="h-full rounded-2xl
              border border-white/[0.08]
              bg-gradient-to-br from-[#111827]
              to-[#0b1019] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-11 h-11 rounded-xl
                  bg-cyan-400/10 flex items-center
                  justify-center text-cyan-400"
                >
                  <Coffee size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold">A little about me</h3>
                  <p className="text-gray-500 text-xs">Beyond the code</p>
                </div>
              </div>

              <div className="space-y-7">
                {highlights.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div
                        className="w-10 h-10 shrink-0
                        rounded-lg bg-white/[0.04]
                        border border-white/[0.06]
                        flex items-center justify-center
                        text-cyan-400"
                      >
                        <Icon size={19} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 mb-1">
                          {item.title}
                        </p>
                        <p
                          className="text-sm text-gray-200
                          font-medium leading-6"
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Note */}
              <div
                className="mt-10 pt-7 border-t
                border-white/[0.08]"
              >
                <p className="text-gray-400 text-sm leading-7">
                  Always curious, always learning, and always looking for the
                  next interesting problem to solve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
