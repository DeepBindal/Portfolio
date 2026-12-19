import React from "react";
import { CalendarDays, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Tata Consultancy Services",
    role: "Software Developer",
    project: "Saudi National Bank (SNB)",
    // TODO: use real dates, e.g. "Jun 2023 – Present"
    period: "Present",
    current: true,
    location: "India",
    type: "Full-time",
    description:
      "Working on enterprise banking solutions using TCS BaNCS, contributing to payment-related development, production support and feature enhancements.",
    highlights: [],
    responsibilities: [
      "Analyze and resolve production defects by debugging application flows, investigating logs and identifying root causes.",
      "Develop and implement code fixes to improve application stability and reliability.",
      "Work on new feature development and enhancements within the payment domain.",
      "Collaborate with QA and Business Analyst teams to understand requirements, validate fixes and deliver solutions.",
    ],
    tech: [
      "Java",
      "Spring",
      "Spring Boot",
      "SQL",
      "Jenkins",
      "JavaScript",
      "TCS BaNCS",
    ],
  },
  {
    company: "Scrooge Casino",
    role: "Software Developer",
    project: "Gaming Platform",
    // TODO: use real dates, e.g. "Jan 2022 – May 2023"
    period: "Previous Experience",
    current: false,
    location: "Remote",
    // TODO: "Development" isn't an employment type. Use Contract, Freelance, Full-time, etc.
    type: "Development",
    description:
      "Contributed to the development and enhancement of a production gaming platform, working across frontend experiences, integrations and platform features.",
    highlights: [
      { value: "20K+", label: "live users on the platform" },
      { value: "50%", label: "active-user growth" },
    ],
    responsibilities: [
      "Developed responsive and interactive interfaces using React, JavaScript and Tailwind CSS.",
      "Worked on platform features including user onboarding, authentication, wallet experiences and VIP gamification.",
      "Integrated frontend components with backend APIs and collaborated on feature rollouts.",
    ],
    tech: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Redux",
      "Node.js",
      "REST APIs",
      "Git",
    ],
  },
];

function ExperienceCard({ experience, isLast }) {
  const {
    company,
    role,
    project,
    period,
    current,
    location,
    type,
    description,
    highlights = [],
    responsibilities,
    tech,
  } = experience;

  return (
    <li className={`relative pl-10 sm:pl-14 ${isLast ? "" : "pb-12"}`}>
      {/* Timeline line: only between roles */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[7px] sm:left-[11px] top-7 -bottom-2 w-px bg-cyan-400/20"
        />
      )}

      {/* Timeline dot: the current role pulses, past roles are muted */}
      <span
        aria-hidden="true"
        className="absolute left-0 sm:left-1 top-2 flex h-4 w-4"
      >
        {current && (
          <span className="absolute inset-0 rounded-full bg-cyan-400/50 animate-ping motion-reduce:animate-none" />
        )}
        <span
          className={`relative h-4 w-4 rounded-full border-[3px] ${
            current
              ? "border-cyan-400 bg-cyan-400/30"
              : "border-white/25 bg-white/5"
          }`}
        />
      </span>

      <article className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7 lg:p-8 transition-colors duration-300 hover:border-cyan-400/25 hover:bg-white/[0.04]">
        <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              {role}
            </h3>
            <p className="mt-2 text-base font-medium text-cyan-400">
              {company}
            </p>
            <p className="text-sm text-gray-400">{project}</p>
          </div>

          <div className="flex flex-col gap-2 text-sm text-gray-400 md:items-end">
            <p className="flex items-center gap-2 text-gray-200">
              <CalendarDays
                size={15}
                aria-hidden="true"
                className="text-cyan-400"
              />
              {period}
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={15} aria-hidden="true" />
              {location}, {type}
            </p>
          </div>
        </header>

        <p className="mb-6 max-w-[65ch] text-base leading-7 text-gray-300">
          {description}
        </p>

        {highlights.length > 0 && (
          <dl className="mb-6 flex flex-wrap gap-x-10 gap-y-4">
            {highlights.map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <dd className="order-1 text-3xl font-bold tabular-nums text-cyan-400">
                  {value}
                </dd>
                <dt className="order-2 text-sm text-gray-400">{label}</dt>
              </div>
            ))}
          </dl>
        )}

        <ul className="space-y-3">
          {responsibilities.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-[15px] leading-6 text-gray-400"
            >
              <span
                aria-hidden="true"
                className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70"
              />
              {item}
            </li>
          ))}
        </ul>

        <ul
          aria-label="Technologies used"
          className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.07] pt-6"
        >
          {tech.map((item) => (
            <li
              key={item}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-gray-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-16 px-5 py-24 text-white sm:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-16">
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-cyan-400" />
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Career Journey
            </span>
          </div>

          <h2
            id="experience-heading"
            className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Professional <span className="text-cyan-400">Experience.</span>
          </h2>

          <p className="max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            From enterprise payment systems at a national bank to a consumer
            gaming platform with 20K+ live users.
          </p>
        </div>

        <ol>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`${experience.company}-${experience.role}`}
              experience={experience}
              isLast={index === experiences.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}