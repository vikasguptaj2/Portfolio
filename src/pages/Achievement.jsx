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
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

import userLogo from "../assets/display123.jpg";
import unstop1 from "../assets/unstop1.png";
import unstop2 from "../assets/unstop2.png";
import unstop3 from "../assets/unstop3.png";

const workItems = [
 {
  title: "Wine Quality Analyzer – 1st Position",
  Desctiption:
    "Achieved 1st position for developing a machine-learning-based Wine Quality Analyzer that accurately predicts wine quality using key chemical features.",
  img: userLogo, 
  Tech: ["Python", "Machine Learning", "Scikit-Learn"],
  More:
    "Built a predictive ML model using regression/classification techniques, performed data preprocessing, feature analysis, and model evaluation. Delivered a working Streamlit dashboard to visualize predictions with an intuitive UI. Recognized for accuracy, presentation, and real-world problem-solving approach.",
},

  {
  title: "IGNITATHON 2025 — Ideathon Participant",
  Desctiption:
    "Participated in the IDEATHON round of IGNITATHON 2025 by submitting an innovative solution proposal based on real-world problem-solving.",
  img: unstop1,
  Tech: ["Problem Solving", "Research", "Presentation"],
  More: "Submitted a 5–10 slide structured solution proposal covering problem analysis, idea validation, and implementation approach. Learned to design scalable solutions, prepare technical documentation, and present ideas clearly.",
  
},


];

const Achievement = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
    <div className="py-8 px-4 md:px-12 lg:px-20 bg-stone-100  text-gray-900">
      <h1 className="text-center font-bold text-3xl mb-10">
        My Achievements
      </h1>

      {/* GRID SYSTEM */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10 place-items-center">

        {workItems.map((item, index) => (
          <Card
            key={index}
            className="w-full max-w-md shadow-lg rounded-xl hover:shadow-2xl transition duration-300"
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

              {/* TECH TAGS */}
              <div className="flex flex-wrap justify-center gap-2">
                {item.Tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-full font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* BUTTON */}
              <Button className="mt-3 w-full" onClick={() => setSelected(item)}>
                View Details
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

          <div className="flex flex-wrap gap-2 mt-4">
            {selected?.Tech.map((tech, i) => (
              <span
                key={i}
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

export default Achievement;
