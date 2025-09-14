import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Wrench, Heart, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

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

export default function GuideCard({ guide, isFavorite, onToggleFavorite }) {
  return (
    <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors duration-200 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <Badge className={categoryColors[guide.category]}>
              {guide.category}
            </Badge>
            <Badge variant="outline" className={difficultyColors[guide.difficulty]}>
              {guide.difficulty}
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onToggleFavorite(guide.id)}
            className="text-gray-400 hover:text-red-400"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current text-red-400' : ''}`} />
          </Button>
        </div>
        <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
          {guide.title}
        </h3>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{guide.estTime || 15} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Wrench className="w-4 h-4" />
            <span>{guide.tools?.length || 0} tools</span>
          </div>
          <span>{guide.steps?.length || 0} steps</span>
        </div>
        
        <div className="flex items-start gap-2 text-xs text-gray-500 mb-4">
          <AlertTriangle className="w-3 h-3 mt-0.5 flex-shrink-0" />
          <p className="line-clamp-2">{guide.safetyTip}</p>
        </div>
        
        <Link to={createPageUrl(`Guide?id=${guide.id}`)}>
          <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
            View Guide
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}