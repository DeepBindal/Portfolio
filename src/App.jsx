import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ContactMe from "./components/ContactMe";
import { Analytics } from "@vercel/analytics/react"

export default function App() {
  return (
    <>
      <div className="flex flex-1 flex-col">
        <Navbar />
        <Hero />
        <Skills />
        <Footer />
        <Projects />
        <ContactMe />
        <Analytics />
      </div>
    </>
  );
}
