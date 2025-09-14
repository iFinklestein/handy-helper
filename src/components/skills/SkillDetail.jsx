import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Brain, AlertTriangle } from "lucide-react";

const categoryColors = {
  Plumbing: "bg-blue-500/20 text-blue-400 border-blue-400/30",
  Electrical: "bg-yellow-500/20 text-yellow-400 border-yellow-400/30",
  "General Repairs": "bg-green-500/20 text-green-400 border-green-400/30",
  Safety: "bg-red-500/20 text-red-400 border-red-400/30",
  Tools: "bg-purple-500/20 text-purple-400 border-purple-400/30"
};

export default function SkillDetail({ skill, onBack, onStartQuiz }) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={onBack}
          className="border-gray-600 text-gray-300 hover:bg-gray-700 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Skills
        </Button>
        
        <div className="flex items-center gap-4 mb-4">
          <Badge className={categoryColors[skill.category]}>
            {skill.category}
          </Badge>
          <Badge variant="outline" className="border-gray-600 text-gray-400">
            {skill.difficulty}
          </Badge>
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2">{skill.name}</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="bg-gray-800 border-gray-700 mb-6">
            <CardHeader>
              <CardTitle className="text-white">Step-by-Step Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {skill.steps?.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-semibold text-sm">
                        {index + 1}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-300 leading-relaxed">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                Pro Tip
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 leading-relaxed">{skill.tip}</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Ready to Practice?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 mb-4">
                Test your knowledge with quiz questions about this skill.
              </p>
              <Button
                onClick={() => onStartQuiz(skill)}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white"
              >
                <Brain className="w-4 h-4 mr-2" />
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}