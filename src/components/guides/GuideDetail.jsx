import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, Clock, Wrench, Package, Heart, AlertTriangle, CheckCircle } from "lucide-react";

const categoryColors = {
  Plumbing: "bg-blue-500/20 text-blue-400 border-blue-400/30",
  Electrical: "bg-yellow-500/20 text-yellow-400 border-yellow-400/30",
  Hardware: "bg-green-500/20 text-green-400 border-green-400/30",
  Appliances: "bg-purple-500/20 text-purple-400 border-purple-400/30",
  Safety: "bg-red-500/20 text-red-400 border-red-400/30",
  Seasonal: "bg-orange-500/20 text-orange-400 border-orange-400/30"
};

const difficultyColors = {
  Easy: "bg-green-500/20 text-green-400 border-green-400/30",
  Moderate: "bg-yellow-500/20 text-yellow-400 border-yellow-400/30"
};

export default function GuideDetail({ guide, isFavorite, onBack, onToggleFavorite }) {
  const [checkedSteps, setCheckedSteps] = useState({});

  const handleStepCheck = (stepIndex) => {
    setCheckedSteps(prev => ({
      ...prev,
      [stepIndex]: !prev[stepIndex]
    }));
  };

  const completedSteps = Object.values(checkedSteps).filter(Boolean).length;
  const totalSteps = guide.steps?.length || 0;
  const progressPercentage = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={onBack}
          className="border-gray-600 text-gray-300 hover:bg-gray-700 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Badge className={categoryColors[guide.category]}>
              {guide.category}
            </Badge>
            <Badge variant="outline" className={difficultyColors[guide.difficulty]}>
              {guide.difficulty}
            </Badge>
          </div>
          
          <Button
            variant="outline"
            onClick={() => onToggleFavorite(guide.id)}
            className={`border-gray-600 ${isFavorite ? 'text-red-400 hover:text-red-300' : 'text-gray-300 hover:text-red-400'}`}
          >
            <Heart className={`w-4 h-4 mr-2 ${isFavorite ? 'fill-current' : ''}`} />
            {isFavorite ? 'Favorited' : 'Add to Favorites'}
          </Button>
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-4">{guide.title}</h1>
        
        <div className="flex items-center gap-6 text-gray-400 mb-6">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            <span>{guide.estTime || 15} minutes</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            <span>{completedSteps}/{totalSteps} steps completed</span>
          </div>
          <div className="flex-1">
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-cyan-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Safety Tip */}
          <Card className="bg-red-500/10 border-red-500/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-400">
                <AlertTriangle className="w-5 h-5" />
                Safety First!
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-red-300 leading-relaxed">{guide.safetyTip}</p>
            </CardContent>
          </Card>

          {/* Steps */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Step-by-Step Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {guide.steps?.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <Checkbox
                      checked={checkedSteps[index] || false}
                      onCheckedChange={() => handleStepCheck(index)}
                      className="mt-1"
                    />
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      checkedSteps[index] 
                        ? 'bg-cyan-500 text-white' 
                        : 'bg-gray-700 text-gray-400'
                    }`}>
                      <span className="font-semibold text-sm">
                        {index + 1}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className={`leading-relaxed ${
                        checkedSteps[index] 
                          ? 'text-gray-400 line-through' 
                          : 'text-gray-300'
                      }`}>
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Tools */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Wrench className="w-5 h-5 text-cyan-400" />
                Tools Needed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {guide.tools?.map((tool, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 bg-gray-700 rounded">
                    <Wrench className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300">{tool}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Parts */}
          {guide.parts && guide.parts.length > 0 && (
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Package className="w-5 h-5 text-cyan-400" />
                  Parts & Materials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {guide.parts.map((part, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-gray-700 rounded">
                      <Package className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-300">{part}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Progress Summary */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Progress Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Completion</span>
                  <span className="text-white font-medium">{Math.round(progressPercentage)}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500">
                  {completedSteps} of {totalSteps} steps completed
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}