import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const categoryColors = {
  Plumbing: "bg-blue-500/20 text-blue-400 border-blue-400/30",
  Electrical: "bg-yellow-500/20 text-yellow-400 border-yellow-400/30",
  "General Repairs": "bg-green-500/20 text-green-400 border-green-400/30",
  Safety: "bg-red-500/20 text-red-400 border-red-400/30",
  Tools: "bg-purple-500/20 text-purple-400 border-purple-400/30"
};

export default function TodaysSkill({ skill }) {
  if (!skill) return null;

  return (
    <Card className="bg-gray-800 border-gray-700 mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-white">
            <BookOpen className="w-5 h-5 text-orange-400" />
            Today's Skill
          </CardTitle>
          <Badge className={categoryColors[skill.category]}>
            {skill.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <h3 className="text-xl font-semibold text-white mb-3">{skill.name}</h3>
        <p className="text-gray-400 mb-4">{skill.tip}</p>
        <div className="flex gap-3">
          <Link to={createPageUrl(`Skills?skillId=${skill.id}`)}>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
              View Steps
            </Button>
          </Link>
          <Link to={createPageUrl(`Practice?skillId=${skill.id}`)}>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              Start Quiz
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}