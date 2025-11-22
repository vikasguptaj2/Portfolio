import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card";

import userLogo from "../assets/user.jpg";
import anshu from "../assets/anshumat.png";
import web from "../assets/web.png";
import raj from "../assets/rajratan.png"

const workItems = [
  {
  title: "Anshumat Foundation Website",
  Desctiption:
    "A fully responsive and modern NGO website built with React.js, Redux Toolkit, Tailwind CSS, and ShadCN UI. Designed clean UI, implemented smooth navigation, and optimized for all devices.",
  img: anshu,
  Tech: ["React.js", "Redux Toolkit", "Tailwind", "ShadCN UI "],
  More:
    "Includes dynamic sections, reusable components, responsive layouts, and fast loading performance. Focused on user experience, accessibility, and pixel-perfect design.",
  link: (
    <a
      href="https://anshumat-foundation-git-main-vikas-guptas-projects-11e65379.vercel.app/"
      target="_blank"
      className="text-blue-600 underline"
    >
      Live Demo
    </a>
  ),
},
{
  title: "WebGuard – Vulnerability Checking Website",
  Desctiption:
    "A web-based vulnerability checking tool built using React.js and Tailwind CSS. Designed to analyze URLs and display security-related insights with a clean, responsive UI.",
  img: web,
  Tech: ["React.js", "Tailwind CSS", "API Integration" , "Learn about SSL security" ],
  More:
    "Implemented URL scanning logic, input validation, threat-level indicators, and dynamic UI components. The project focuses on secure design, responsive layouts, and fast client-side performance.",
  link: (
    <a
      href="https://web-guard-5r61.vercel.app/"
      target="_blank"
      className="text-blue-600 underline"
    >
      Live Demo
    </a>
  ),
},  
{
  title: "Rajratan Company Website – Full Stack Redesign",
  Desctiption:
    "A complete redesign and redevelopment challenge for Rajratan company, built from scratch using a modern full-stack approach. Focused on improving UI/UX, performance, and user workflow.",
  img: raj,
  Tech: ["React.js", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "JWT", "REST API"],
  More:
    "Developed a fully responsive frontend with React and Redux Toolkit, integrated secure user authentication using JWT, and created REST APIs with Node.js and Express. Designed a clean dashboard, improved navigation flow, and implemented optimized backend logic for real-world production use.",
  link: (
    <a
      href="#"
      target="_blank"
      className="text-blue-600 underline"
    >
      Deployment In Progress
    </a>
  )
},



];

const Project = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
    <div className="py-8 px-4 md:px-12 lg:px-20 bg-stone-100  text-gray-900 ">
      <h1 className="text-center font-bold text-3xl mb-8">My Work</h1>

      {/* GRID LAYOUT FOR PROJECT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">

        {workItems.map((item, index) => (
          <Card
            key={index}
            className="w-full max-w-sm shadow-lg rounded-xl hover:shadow-2xl transition duration-300"
          >
            <CardHeader>
              <HoverCard>
                <HoverCardTrigger>
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </HoverCardTrigger>
                <HoverCardContent className="text-center font-medium">
                  {item.title}
                </HoverCardContent>
              </HoverCard>
            </CardHeader>

            <CardContent className="text-center space-y-4 px-4 pb-6">
              <p className="text-gray-700">{item.Desctiption}</p>

              {/* TECH STACK */}
              <div className="flex flex-wrap justify-center gap-2">
                {item.Tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* VIEW BUTTON */}
              <Button className="mt-3 w-full" onClick={() => setSelected(item)}>
                View Project
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* MODAL POPUP */}
      <Dialog open={selected !== null} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {selected?.title}
            </DialogTitle>
          </DialogHeader>

          <img
            src={selected?.img}
            alt={selected?.title}
            className="w-full h-52 object-cover rounded-xl mb-4"
          />

          <p className="text-gray-700">{selected?.Desctiption}</p>
          <p className="mt-4 text-gray-700">{selected?.More}</p>
          <p className="mt-4 text-gray-700">{selected?.link}</p>

          <div className="flex flex-wrap gap-2 mt-4">
            {selected?.Tech.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
    <div className="w-full h-px bg-gray-300"></div>
    </>
  );
};

export default Project;
