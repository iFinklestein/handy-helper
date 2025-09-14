import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, Calendar, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const upcomingReminders = [
  {
    id: 1,
    task: "Change air filter",
    dueIn: "2 weeks",
    category: "HVAC",
    priority: "medium"
  },
  {
    id: 2,
    task: "Test smoke detectors",
    dueIn: "1 month",
    category: "Safety",
    priority: "high"
  },
  {
    id: 3,
    task: "Clean gutters",
    dueIn: "6 weeks",
    category: "Seasonal",
    priority: "low"
  }
];

const priorityColors = {
  high: "bg-red-500/20 text-red-400 border-red-400/30",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-400/30",
  low: "bg-green-500/20 text-green-400 border-green-400/30"
};

export default function MaintenanceReminders() {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Bell className="w-5 h-5 text-cyan-400" />
          Maintenance Reminders
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingReminders.map((reminder) => (
            <div 
              key={reminder.id}
              className="flex items-center justify-between p-3 rounded-lg bg-gray-700"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge className={priorityColors[reminder.priority]}>
                    {reminder.priority}
                  </Badge>
                  <Badge variant="outline" className="border-gray-600 text-gray-400 text-xs">
                    {reminder.category}
                  </Badge>
                </div>
                <h4 className="font-medium text-white text-sm">{reminder.task}</h4>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Calendar className="w-3 h-3" />
                  <span>{reminder.dueIn}</span>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-6 h-6 text-gray-400 hover:text-green-400"
                >
                  <CheckCircle className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-700">
          <Link to={createPageUrl("Settings")}>
            <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700 text-sm">
              Manage Reminders
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}