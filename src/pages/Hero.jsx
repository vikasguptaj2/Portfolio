import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowDownToLine, Send } from "lucide-react";

const Hero = () => {
  return (

    <>
    <section className="w-full bg-stone-100
text-gray-900 py-24 px-6 ">

   
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6 animate-fadeIn">

        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900">
          Hi, I’m <span className="text-blue-600">Vikas Gupta</span>
        </h1>

       
        <h3 className="text-2xl md:text-3xl font-bold text-gray-700">
          Full Stack Developer & Machine Learning Engineer
        </h3>

        <p className="max-w-2xl text-lg md:text-xl text-gray-600 leading-relaxed">
          I build modern, scalable and user-friendly digital experiences — from
          beautiful frontend interfaces to powerful backend systems and 
          intelligent AI/ML models tailored for real-world impact.
        </p>

      
        <div className="flex flex-col md:flex-row gap-4 mt-4">

  
          <a
            href="/Software_Developer.pdf"
            download
            className="w-full md:w-auto"
          >
            <Button className="px-6 py-3 font-semibold text-lg flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
              <ArrowDownToLine size={20} />
              Download CV
            </Button>
          </a>

      
          <a href="#contact" className="w-full md:w-auto">
            <Button
              variant="outline"
              className="px-6 py-3 font-semibold text-lg flex items-center gap-2 border-gray-700 text-gray-900 hover:bg-gray-800 hover:text-white"
            >
              <Send size={18} />
              Get Started
            </Button>
          </a>

        </div>
      </div>
    </section>
    <div className="w-full h-px bg-gray-300"></div>
    </>
  );
};

export default Hero;
