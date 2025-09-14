import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { format, subDays } from 'date-fns';

export default function ProgressChart({ progressData }) {
  // Generate last 14 days of data
  const chartData = Array.from({ length: 14 }, (_, i) => {
    const date = subDays(new Date(), 13 - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayData = progressData?.find(d => d.date === dateStr);
    
    return {
      date: format(date, 'MMM d'),
      questions: dayData?.questionsAnswered || 0,
    };
  });

  return (
    <Card className="bg-gray-800 border-gray-700 col-span-2">
      <CardHeader>
        <CardTitle className="text-white">Progress (Last 14 Days)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis 
                dataKey="date" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 12 }}
              />
              <Bar 
                dataKey="questions" 
                fill="#F97316" 
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}