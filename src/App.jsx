import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ContactMe from "./components/ContactMe";
import { Analytics } from "@vercel/analytics/react";
import Experience from "./components/Experience";
import About from "./components/About";
import Preloader from "./components/Preloader";

export default function App() {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <div className="sedan-sc-regular flex flex-1 flex-col">
        {loading ? (
          <Preloader onComplete={() => setLoading(false)}/>
        ) : (
          <>
            <Navbar />
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <ContactMe />
            <Analytics />
          </>
        )}
      </div>
    </>
  );
}
