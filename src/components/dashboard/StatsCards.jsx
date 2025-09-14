import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Target, Flame, Trophy } from "lucide-react";

export default function StatsCards({ dailyGoal, currentStreak, bestStreak, totalAttempts }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">Daily Goal</p>
              <p className="text-3xl font-bold text-white mt-2">{dailyGoal}</p>
              <p className="text-xs text-gray-500 mt-1">questions/day</p>
            </div>
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <Target className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">Current Streak</p>
              <p className="text-3xl font-bold text-white mt-2">{currentStreak}</p>
              <p className="text-xs text-gray-500 mt-1">days</p>
            </div>
            <div className="p-3 bg-orange-500/20 rounded-xl">
              <Flame className="w-6 h-6 text-orange-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400">Best Streak</p>
              <p className="text-3xl font-bold text-white mt-2">{bestStreak}</p>
              <p className="text-xs text-gray-500 mt-1">days</p>
            </div>
            <div className="p-3 bg-yellow-500/20 rounded-xl">
              <Trophy className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}