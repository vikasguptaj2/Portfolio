import React from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

import { Card, CardContent, CardHeader } from "@/components/ui/card";

import userLogo from "../assets/image.png";

const CardImg = () => {
  return (
    <div className="w-full mx-auto">
      <Card className="shadow-lg rounded-xl p-4">
        <CardHeader>
          <HoverCard >
            <HoverCardTrigger className="flex justify-center mt-8">
              <img
                src={userLogo}
                alt="Vikas Gupta"
                className="w-40 h-40 rounded-full object-cover ring-2 ring-gray-200 hover:scale-105 transition"
              />
            </HoverCardTrigger>
            <HoverCardContent className="text-center text-sm font-medium">
              Vikas Gupta – Full Stack Developer & Machine Learning Engineer
            </HoverCardContent>
          </HoverCard>
        </CardHeader>

        <CardContent className="text-center space-y-4 text-gray-700 leading-relaxed text-lg ">
          <p>
            I am a highly driven developer with a strong foundation in full-stack
            web development and applied machine learning. I focus on building
            clean, scalable, and user-centric solutions that solve real-world
            problems.
          </p>

          <p>
            My work reflects a balance of technical understanding, attention to
            detail, and a passion for continuous improvement. I enjoy turning
            ideas into polished, functional products—crafting intuitive
            interfaces, architecting reliable systems, and delivering
            high-quality results.
          </p>

          <div className="text-xl font-bold flex flex-col gap-4">
            “First, solve the problem. Then, write the code.”
            <h1 className="text-xl font-bold">— John Johnson</h1>

          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CardImg;
