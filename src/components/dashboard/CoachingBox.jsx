import React, { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const coachingTips = [
  "Measure twice, cut once.",
  "Electricity doesn't care about your excuses.",
  "Duct tape isn't always the answer… but it's close.",
  "Always turn off the water before fixing plumbing.",
  "The right tool for the job saves time and frustration.",
  "Safety glasses aren't just a suggestion.",
  "When in doubt, call a professional.",
  "A level tool is a handyman's best friend.",
  "Test circuits twice before working on them.",
  "Quality materials cost less in the long run.",
  "Clean up as you go - future you will thank present you.",
  "Read the manual, even if you think you know better."
];

export default function CoachingBox() {
  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip(prev => (prev + 1) % coachingTips.length);
    }, 10000); // Rotate every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const getNextTip = () => {
    setCurrentTip(prev => (prev + 1) % coachingTips.length);
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-400" />
            <span className="font-semibold text-white">Coach's Corner</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={getNextTip}
            className="text-gray-400 hover:text-white hover:bg-gray-700 -mt-2"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-gray-300 leading-relaxed">
          "{coachingTips[currentTip]}"
        </p>
      </CardContent>
    </Card>
  );
}