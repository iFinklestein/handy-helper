import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle, XCircle, Info } from "lucide-react";

export default function QuizQuestion({ 
  question, 
  currentIndex, 
  totalQuestions, 
  onAnswer,
  showResult,
  isCorrect,
  userAnswer
}) {
  const [selectedAnswer, setSelectedAnswer] = useState("");

  const handleSubmit = () => {
    if (selectedAnswer.trim()) {
      onAnswer(selectedAnswer);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && selectedAnswer.trim()) {
      handleSubmit();
    }
  };

  const hasChoices = question.choices && question.choices.length > 0;

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-400">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <div className="w-24 h-2 bg-gray-700 rounded-full">
            <div 
              className="h-full bg-orange-500 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
        <CardTitle className="text-white text-lg">
          {question.prompt}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {!showResult ? (
          <div className="space-y-4">
            {hasChoices ? (
              <RadioGroup 
                value={selectedAnswer} 
                onValueChange={setSelectedAnswer}
                className="space-y-3"
              >
                {question.choices.map((choice, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors">
                    <RadioGroupItem 
                      value={choice} 
                      id={`choice-${index}`}
                      className="border-gray-500"
                    />
                    <Label 
                      htmlFor={`choice-${index}`} 
                      className="flex-1 text-gray-200 cursor-pointer"
                    >
                      {choice}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            ) : (
              <Input
                placeholder="Type your answer here..."
                value={selectedAnswer}
                onChange={(e) => setSelectedAnswer(e.target.value)}
                onKeyPress={handleKeyPress}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                autoFocus
              />
            )}
            
            <Button
              onClick={handleSubmit}
              disabled={!selectedAnswer.trim()}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white"
            >
              Submit Answer
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className={`p-4 rounded-lg flex items-start gap-3 ${
              isCorrect ? 'bg-green-500/20 border border-green-500/30' : 'bg-red-500/20 border border-red-500/30'
            }`}>
              {isCorrect ? (
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <p className={`font-medium mb-1 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                  {isCorrect ? 'Correct!' : 'Incorrect'}
                </p>
                <p className="text-sm text-gray-300">
                  Your answer: <span className="font-medium">{userAnswer}</span>
                </p>
                {!isCorrect && (
                  <p className="text-sm text-gray-300 mt-1">
                    Correct answer: <span className="font-medium text-green-400">{question.correctAnswer}</span>
                  </p>
                )}
              </div>
            </div>
            
            <div className="p-4 bg-blue-500/20 border border-blue-500/30 rounded-lg">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-blue-400 font-medium mb-1">Explanation</p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {question.explanation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}