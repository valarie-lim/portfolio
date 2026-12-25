import React from "react";
import Hero from "../sections/Hero.jsx";
import About from "../sections/About.jsx";
import Experience from "../sections/Experience.jsx";
import Projects from "../sections/Projects.jsx";
import Skills from "../sections/Skills.jsx";
import Education from "../sections/Education.jsx";
import Contact from "../sections/Contact.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
