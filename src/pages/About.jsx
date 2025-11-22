import React from "react";

import CardImg from "@/components/CardImg";
import AboutSkills from "@/components/AboutSkills";
import AboutStrength from "@/components/AboutStrength";

const About = () => {
  return (
    <>
    <div className="px-4 md:px-10 lg:px-20 py-8  text-gray-900 bg-stone-100 ">
      <h1 className="text-4xl font-bold text-center mb-8 ">
        About Me & Skills
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">

      
        <CardImg />

        <AboutSkills />

        <div className="md:col-span-2">
          <AboutStrength />
        </div>

      </div>
     
    </div>
    <div className="w-full h-px bg-gray-300"></div>
    </>
  );
};

export default About;
