import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const AboutSkills = () => {
  return (
    <div>
      <Card className="rounded-xl shadow-md hover:shadow-lg transition p-6">
  <CardHeader>
    <CardTitle className="text-xl font-bold">Technical Toolkit</CardTitle>
  </CardHeader>

  <CardContent className="space-y-6 text-gray-700">

    {/* SKILL GROUP */}
    <div>
      <p className="font-semibold text-lg mb-2">Frontend</p>
      <ul className="flex flex-wrap gap-2">
        <li className="px-3 py-1 bg-gray-100 rounded-md">React</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">JavaScript</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">Tailwind CSS</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">Bootstrap</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">Shadcn UI</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">HTML</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">CSS</li>
      </ul>
    </div>

    <div>
      <p className="font-semibold text-lg mb-2">Backend</p>
      <ul className="flex flex-wrap gap-2">
        <li className="px-3 py-1 bg-gray-100 rounded-md">Node.js</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">Express</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">REST APIs</li>
      </ul>
    </div>

    <div>
      <p className="font-semibold text-lg mb-2">ML / Deep Learning</p>
      <ul className="flex flex-wrap gap-2">
        <li className="px-3 py-1 bg-gray-100 rounded-md">Python</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">Numpy</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">Pandas</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">Matplotlib</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">Scikit-Learn</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">Pytorch</li>
      </ul>
    </div>

    <div>
      <p className="font-semibold text-lg mb-2">Tools & Others</p>
      <ul className="flex flex-wrap gap-2">
        <li className="px-3 py-1 bg-gray-100 rounded-md">Git</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">GitHub</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">VS Code</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">Postman</li>
      </ul>
    </div>

    <div>
      <p className="font-semibold text-lg mb-2">Database</p>
      <ul className="flex flex-wrap gap-2">
        <li className="px-3 py-1 bg-gray-100 rounded-md">MySQL</li>
        <li className="px-3 py-1 bg-gray-100 rounded-md">MongoDB</li>
      </ul>
    </div>

  </CardContent>
</Card>

    </div>
  );
};

export default AboutSkills;
