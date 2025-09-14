import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Wrench } from "lucide-react";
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

export default function FeaturedGuides({ guides }) {
  if (!guides || guides.length === 0) return null;

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <Wrench className="w-6 h-6 text-cyan-400" />
        Featured Fixes
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guides.slice(0, 3).map((guide) => (
          <Link key={guide.id} to={createPageUrl(`Guide?id=${guide.id}`)}>
            <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors duration-200 group cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-2">
                  <Badge className={categoryColors[guide.category]}>
                    {guide.category}
                  </Badge>
                  <Badge variant="outline" className="border-gray-600 text-gray-400 text-xs">
                    {guide.difficulty}
                  </Badge>
                </div>
                <CardTitle className="text-lg text-white group-hover:text-cyan-400 transition-colors">
                  {guide.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{guide.estTime || 15} min</span>
                  </div>
                  <span>{guide.steps?.length || 0} steps</span>
                </div>
                
                <p className="text-gray-500 text-sm line-clamp-2">
                  {guide.safetyTip}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}