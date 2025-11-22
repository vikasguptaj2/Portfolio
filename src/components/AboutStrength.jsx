import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AboutStrength = () => {
  return (
    <div>

      <Card className="rounded-xl shadow-md hover:shadow-lg transition p-6">
  <CardHeader>
    <CardTitle className="text-xl font-semibold">My Strengths</CardTitle>
  </CardHeader>

  <CardContent>
    <ul className="list-disc list-inside space-y-3 text-gray-700 leading-relaxed">
      <li>Strong problem-solving skills & analytical thinking.</li>
      <li>Excellent communication & teamwork abilities.</li>
      <li>Adaptability to new technologies and environments.</li>
      <li>Attention to detail and commitment to quality.</li>
      <li>Time management and ability to meet deadlines.</li>
    </ul>
  </CardContent>
</Card>

    </div>
  );
};

export default AboutStrength;
