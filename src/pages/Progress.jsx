import React, { useState, useEffect } from "react";
import { UserProgress } from "@/api/entities";
import { DailyProgress } from "@/api/entities";
import { Skill } from "@/api/entities";
import { User } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Calendar, Trophy, Target } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { format, subDays } from 'date-fns';

export default function ProgressPage() {
  const [userProgress, setUserProgress] = useState([]);
  const [dailyProgress, setDailyProgress] = useState([]);
  const [skills, setSkills] = useState([]);
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    skillsCompleted: 0,
    totalQuestions: 0,
    averageScore: 0,
    currentStreak: 0
  });

  useEffect(() => {
    loadProgressData();
  }, []);

  const loadProgressData = async () => {
    try {
      const [progressData, dailyData, skillsData, userData] = await Promise.all([
        UserProgress.list(),
        DailyProgress.list('-date', 30),
        Skill.list(),
        User.me()
      ]);

      setUserProgress(progressData);
      setDailyProgress(dailyData);
      setSkills(skillsData);
      setUser(userData);

      // Calculate stats
      const completed = progressData.filter(p => p.completed).length;
      const totalQuestions = progressData.reduce((sum, p) => sum + (p.questionsAnswered || 0), 0);
      const totalCorrect = progressData.reduce((sum, p) => sum + (p.correctAnswers || 0), 0);
      const averageScore = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
      
      let streak = 0;
      const dailyGoal = userData?.dailyGoal || 5;
      for (let i = 0; i < dailyData.length; i++) {
        const dayData = dailyData.find(d => 
          d.date === format(subDays(new Date(), i), 'yyyy-MM-dd')
        );
        
        if (dayData && (dayData.questionsAnswered || 0) >= dailyGoal) {
          streak++;
        } else {
          break;
        }
      }

      setStats({
        skillsCompleted: completed,
        totalQuestions,
        averageScore,
        currentStreak: streak
      });
    } catch (error) {
      console.error('Error loading progress data:', error);
    }
  };

  const exportProgress = () => {
    const csvData = userProgress.map(progress => {
      const skill = skills.find(s => s.id === progress.skillId);
      return {
        'Skill Name': skill?.name || 'Unknown',
        'Category': skill?.category || 'Unknown',
        'Completed': progress.completed ? 'Yes' : 'No',
        'Questions Answered': progress.questionsAnswered || 0,
        'Correct Answers': progress.correctAnswers || 0,
        'Score': progress.questionsAnswered > 0 
          ? `${Math.round((progress.correctAnswers / progress.questionsAnswered) * 100)}%` 
          : '0%',
        'Last Practiced': progress.lastPracticed 
          ? format(new Date(progress.lastPracticed), 'yyyy-MM-dd')
          : 'Never'
      };
    });

    const headers = Object.keys(csvData[0] || {});
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => headers.map(header => `"${row[header]}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'handyman-progress.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Prepare chart data
  const chartData = Array.from({ length: 14 }, (_, i) => {
    const date = subDays(new Date(), 13 - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayData = dailyProgress.find(d => d.date === dateStr);
    
    return {
      date: format(date, 'MMM d'),
      questions: dayData?.questionsAnswered || 0,
      correct: dayData?.correctAnswers || 0
    };
  });

  const categoryData = skills.reduce((acc, skill) => {
    const progress = userProgress.find(p => p.skillId === skill.id);
    if (progress && progress.completed) {
      acc[skill.category] = (acc[skill.category] || 0) + 1;
    }
    return acc;
  }, {});

  const categoryChartData = Object.entries(categoryData).map(([category, count]) => ({
    category,
    completed: count
  }));

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Progress Tracking</h1>
          <p className="text-gray-400">Monitor your handyman skill development</p>
        </div>
        <Button
          onClick={exportProgress}
          variant="outline"
          className="border-gray-600 text-gray-300 hover:bg-gray-700"
        >
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Skills Completed</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.skillsCompleted}</p>
                <p className="text-xs text-gray-500 mt-1">out of {skills.length}</p>
              </div>
              <div className="p-3 bg-green-500/20 rounded-xl">
                <Trophy className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Questions Answered</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.totalQuestions}</p>
                <p className="text-xs text-gray-500 mt-1">total practice</p>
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
                <p className="text-sm font-medium text-gray-400">Average Score</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.averageScore}%</p>
                <p className="text-xs text-gray-500 mt-1">across all quizzes</p>
              </div>
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <Target className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Current Streak</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.currentStreak}</p>
                <p className="text-xs text-gray-500 mt-1">days active</p>
              </div>
              <div className="p-3 bg-orange-500/20 rounded-xl">
                <Calendar className="w-6 h-6 text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Daily Activity (Last 14 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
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
                  <Line 
                    type="monotone" 
                    dataKey="questions" 
                    stroke="#F97316" 
                    strokeWidth={3}
                    dot={{ fill: '#F97316', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Skills by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryChartData}>
                  <XAxis 
                    dataKey="category" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#9CA3AF', fontSize: 10 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  />
                  <Bar 
                    dataKey="completed" 
                    fill="#10B981"
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Skills Progress List */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Skills Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {skills.map(skill => {
              const progress = userProgress.find(p => p.skillId === skill.id);
              const scorePercentage = progress && progress.questionsAnswered > 0
                ? Math.round((progress.correctAnswers / progress.questionsAnswered) * 100)
                : 0;
              
              return (
                <div key={skill.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-medium text-white">{skill.name}</h3>
                      {progress?.completed && (
                        <Badge className="bg-green-500/20 text-green-400 border-green-400/30">
                          Completed
                        </Badge>
                      )}
                      <Badge variant="outline" className="border-gray-500 text-gray-400 text-xs">
                        {skill.category}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>
                        {progress?.questionsAnswered || 0} questions answered
                      </span>
                      {progress && progress.questionsAnswered > 0 && (
                        <span>Score: {scorePercentage}%</span>
                      )}
                      {progress?.lastPracticed && (
                        <span>
                          Last: {format(new Date(progress.lastPracticed), 'MMM d, yyyy')}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${
                      progress?.completed ? 'text-green-400' : 'text-gray-500'
                    }`}>
                      {progress?.completed ? '✓' : '○'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}