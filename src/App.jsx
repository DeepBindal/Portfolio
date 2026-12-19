import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ContactMe from "./components/ContactMe";
import { Analytics } from "@vercel/analytics/react"
import Experience from "./components/Experience";
import About from "./components/About";

export default function App() {
  return (
    <>
      <div className="sedan-sc-regular flex flex-1 flex-col">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <ContactMe />
        <Analytics />
      </div>
    </>
  );
}
