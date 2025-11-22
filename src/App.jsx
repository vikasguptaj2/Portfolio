import React from "react";

import Achievement from "./pages/Achievement.jsx";
import About from "./pages/About.jsx";
import Project from "./pages/Project.jsx";
import Contact from "./pages/Contact.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./pages/Hero.jsx";

import Footer from './components/Footer.jsx'

const App = () => {
  return (
    <>
      <Navbar></Navbar>
      <section id="home">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="project">
        <Project />
      </section>
      <section id="achievement">
        <Achievement />
      </section>
      <section id="contact">
        <Contact />
      </section>
      <Footer></Footer>
    </>
  );
};

export default App;
