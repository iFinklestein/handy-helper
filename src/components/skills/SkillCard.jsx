import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Brain, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const categoryColors = {
  Plumbing: "bg-blue-500/20 text-blue-400 border-blue-400/30",
  Electrical: "bg-yellow-500/20 text-yellow-400 border-yellow-400/30",
  "General Repairs": "bg-green-500/20 text-green-400 border-green-400/30",
  Safety: "bg-red-500/20 text-red-400 border-red-400/30",
  Tools: "bg-purple-500/20 text-purple-400 border-purple-400/30"
};

const difficultyColors = {
  Beginner: "bg-green-500/20 text-green-400 border-green-400/30",
  Intermediate: "bg-orange-500/20 text-orange-400 border-orange-400/30"
};

export default function SkillCard({ skill, progress, onViewSkill, onStartQuiz }) {
  const isCompleted = progress?.completed;

  return (
    <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors duration-200 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            {isCompleted && <CheckCircle className="w-5 h-5 text-green-400" />}
            <Badge className={categoryColors[skill.category]}>
              {skill.category}
            </Badge>
          </div>
          <Badge variant="outline" className={difficultyColors[skill.difficulty]}>
            {skill.difficulty}
          </Badge>
        </div>
        <h3 className="text-lg font-semibold text-white group-hover:text-orange-400 transition-colors">
          {skill.name}
        </h3>
      </CardHeader>
      
      <CardContent>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {skill.tip}
        </p>
        
        <div className="text-xs text-gray-500 mb-4">
          {skill.steps?.length || 0} steps
          {progress && (
            <span className="ml-2">
              • {progress.correctAnswers || 0}/{progress.questionsAnswered || 0} correct
            </span>
          )}
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewSkill(skill)}
            className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            View
          </Button>
          <Button
            size="sm"
            onClick={() => onStartQuiz(skill)}
            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
          >
            <Brain className="w-4 h-4 mr-2" />
            Quiz
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}