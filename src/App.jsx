import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Statistics from "./components/Statistics";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import ContactForm from "./components/ContactForm";
import BackToTop from "./components/BackToTop";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="container">
        <Home />
        <About />
        <Statistics />
        <Services />
        <Experience />
        <Skills />
        <Projects />
        <CTA />
        <section id="contact">
          <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Get In Touch</h1>
          <ContactForm />
          <Contact />
        </section>
      </div>
      <BackToTop />
    </>
  );
};

export default App;
