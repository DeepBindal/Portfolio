import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cursor, useTypewriter } from "react-simple-typewriter";
import { Link } from "react-scroll";

// Edit your details here.
const PROFILE = {
  name: "Your Name",
  image: "/PPImage.jpg", 
  resume: "https://drive.google.com/file/d/1NXR-J7qUnAvh4P81V7KswimY2jvUOXFh/view?usp=drive_link", 
  github: "https://github.com/DeepBindal",
  linkedin: "https://www.linkedin.com/in/deep-bindal",
  available: true,
  bio: "I build fast, accessible web apps with React and Node, and care about clean code and interfaces that feel good to use.",
  roles: ["Web Developer", "React Developer", "Node Developer", "Java Developer"],
};

const initials = PROFILE.name
  .split(" ")
  .map((part) => part[0])
  .slice(0, 2)
  .join("")
  .toUpperCase();

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const [text] = useTypewriter({
    words: PROFILE.roles,
    loop: 0, // 0 = repeat forever
    typeSpeed: 70,
    deleteSpeed: 40,
    delaySpeed: 1600,
  });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.12 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };
  const imageIn = {
    hidden: { opacity: 0, x: reduceMotion ? 0 : 32 },
    show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
  };

  return (
    <section
      id="home"
      className="montserrat-font mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-12 text-white lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:py-20"
    >
      {/* Text */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="order-2 flex flex-col items-start lg:order-1"
      >
        {PROFILE.available && (
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to work
          </motion.div>
        )}

        <motion.h1
          variants={item}
          className="sedan-sc-regular text-5xl leading-[1.05] sm:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m {PROFILE.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 min-h-[2.5rem] text-2xl text-gray-300 lg:min-h-[3rem] lg:text-4xl"
          aria-label={`I'm a ${PROFILE.roles.join(", ")}`}
        >
          <span aria-hidden="true">
            I&apos;m a{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text font-semibold text-transparent">
              {text}
            </span>
            <Cursor cursorColor="#22d3ee" />
          </span>
        </motion.p>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-base leading-relaxed text-gray-400 lg:text-lg"
        >
          {PROFILE.bio}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to="portfolio"
            href="#portfolio"
            smooth
            duration={500}
            offset={-80}
            className="cursor-pointer rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 font-medium text-white shadow-lg shadow-blue-500/20 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            View my work
          </Link>
          <a
            href={PROFILE.resume}
            download
            className="rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:border-cyan-400 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            Download CV
          </a>
        </motion.div>

        <motion.ul variants={item} className="mt-8 flex items-center gap-3">
          <li>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              <GithubIcon />
            </a>
          </li>
          <li>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              <LinkedinIcon />
            </a>
          </li>
        </motion.ul>
      </motion.div>

      {/* Image */}
      <motion.div
        variants={imageIn}
        initial="hidden"
        animate="show"
        className="order-1 flex justify-center lg:order-2 lg:justify-end"
      >
        <div className="relative aspect-[4/5] w-56 sm:w-72 lg:w-[22rem]">
          {/* soft glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-full bg-blue-500/20 blur-3xl"
          />
          {/* offset outline frame */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-cyan-400/40"
          />
          {/* photo */}
          <div className="relative h-full w-full rounded-[2rem] bg-gradient-to-br from-cyan-400 to-blue-600 p-[2px]">
            <div className="h-full w-full overflow-hidden rounded-[calc(2rem-2px)] bg-slate-900">
              {imageFailed ? (
                <div className="flex h-full w-full items-center justify-center sedan-sc-regular text-6xl text-white/80">
                  {initials}
                </div>
              ) : (
                <img
                  src={PROFILE.image}
                  alt={`Portrait of ${PROFILE.name}`}
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover"
                  onError={() => setImageFailed(true)}
                />
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;