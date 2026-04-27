import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Work from "../components/Work";
import About from "../components/About";
import Contact from "../components/Contact";
import Process from "../components/Process";
import Problem from "../components/Problem";

const Home = () => {
  return (
    <div>
      <Hero />
      <Problem/>
      <Services />
      <Work />
      <Process />
      <Contact />
      <About/>
    </div>
  );
};

export default Home;
