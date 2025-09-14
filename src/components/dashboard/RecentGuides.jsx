import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, History, ArrowRight } from "lucide-react";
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

export default function RecentGuides({ guides }) {
  if (!guides || guides.length === 0) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <History className="w-5 h-5 text-cyan-400" />
            Recently Viewed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-400 text-center py-8">
            No recent guides yet. Start exploring to see your history here!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white flex items-center gap-2">
            <History className="w-5 h-5 text-cyan-400" />
            Recently Viewed
          </CardTitle>
          <Link 
            to={createPageUrl("Recents")}
            className="text-cyan-400 hover:text-cyan-300 text-sm flex items-center gap-1"
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {guides.slice(0, 5).map((guide) => (
            <Link 
              key={guide.id}
              to={createPageUrl(`Guide?id=${guide.id}`)}
              className="block p-3 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge className={`${categoryColors[guide.category]} text-xs`}>
                      {guide.category}
                    </Badge>
                    <Badge variant="outline" className="border-gray-600 text-gray-400 text-xs">
                      {guide.difficulty}
                    </Badge>
                  </div>
                  <h4 className="font-medium text-white text-sm">{guide.title}</h4>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock className="w-3 h-3" />
                  <span>{guide.estTime || 15}m</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}