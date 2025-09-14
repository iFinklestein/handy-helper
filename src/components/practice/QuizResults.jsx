import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, RotateCcw, BookOpen } from "lucide-react";

export default function QuizResults({ 
  skill, 
  score, 
  totalQuestions, 
  onRetry, 
  onViewSkill, 
  onBackToSkills 
}) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const isExcellent = percentage >= 80;
  const isGood = percentage >= 60;

  const getResultColor = () => {
    if (isExcellent) return 'text-green-400';
    if (isGood) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getResultMessage = () => {
    if (isExcellent) return "Excellent work! You've mastered this skill!";
    if (isGood) return "Good job! You're getting the hang of it.";
    return "Keep practicing! You'll get there.";
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-orange-500/20 rounded-full flex items-center justify-center">
          <Trophy className={`w-8 h-8 ${getResultColor()}`} />
        </div>
        <CardTitle className="text-2xl text-white mb-2">
          Quiz Complete!
        </CardTitle>
        <div className="space-y-2">
          <div className="text-4xl font-bold">
            <span className={getResultColor()}>{score}</span>
            <span className="text-gray-400">/{totalQuestions}</span>
          </div>
          <Badge variant={isExcellent ? "default" : isGood ? "secondary" : "destructive"} className="text-sm">
            {percentage}% Score
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-white mb-2">{skill.name}</h3>
          <p className={`${getResultColor()} font-medium`}>
            {getResultMessage()}
          </p>
        </div>

        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${
              isExcellent ? 'bg-green-500' : isGood ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Button
            variant="outline"
            onClick={onRetry}
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Retry Quiz
          </Button>
          
          <Button
            variant="outline"
            onClick={onViewSkill}
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Review Steps
          </Button>
          
          <Button
            onClick={onBackToSkills}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            Back to Skills
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}