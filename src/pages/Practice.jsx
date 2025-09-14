import React, { useState, useEffect } from "react";
import { Skill } from "@/api/entities";
import { Question } from "@/api/entities";
import { UserProgress } from "@/api/entities";
import { DailyProgress } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import QuizQuestion from "../components/practice/QuizQuestion";
import QuizResults from "../components/practice/QuizResults";

export default function PracticePage() {
  const navigate = useNavigate();
  const [currentSkill, setCurrentSkill] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPracticeData();
  }, []);

  const loadPracticeData = async () => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const skillId = urlParams.get('skillId');
      
      if (skillId) {
        // Load specific skill
        const skills = await Skill.list();
        const skill = skills.find(s => s.id === skillId);
        if (skill) {
          setCurrentSkill(skill);
          const skillQuestions = await Question.filter({ skillId: skillId });
          setQuestions(skillQuestions);
        }
      } else {
        // Load random skill for general practice
        const skills = await Skill.list();
        if (skills.length > 0) {
          const randomSkill = skills[Math.floor(Math.random() * skills.length)];
          setCurrentSkill(randomSkill);
          const skillQuestions = await Question.filter({ skillId: randomSkill.id });
          setQuestions(skillQuestions);
        }
      }
    } catch (error) {
      console.error('Error loading practice data:', error);
    }
    setIsLoading(false);
  };

  const checkAnswer = (answer, correctAnswer) => {
    // Lenient checking - normalize both answers
    const normalizeAnswer = (str) => {
      return str.toLowerCase()
        .replace(/[^\w\s]/g, '') // Remove punctuation
        .replace(/\s+/g, ' ') // Normalize whitespace
        .trim();
    };

    const userNormalized = normalizeAnswer(answer);
    const correctNormalized = normalizeAnswer(correctAnswer);
    
    // Check for exact match or if user answer contains key terms
    return userNormalized === correctNormalized || 
           correctNormalized.includes(userNormalized) ||
           userNormalized.includes(correctNormalized);
  };

  const handleAnswer = async (answer) => {
    const currentQuestion = questions[currentQuestionIndex];
    const correct = checkAnswer(answer, currentQuestion.correctAnswer);
    
    setUserAnswer(answer);
    setIsCorrect(correct);
    setShowResult(true);
    
    if (correct) {
      setScore(prev => prev + 1);
    }

    // Update progress after a delay to show result
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setShowResult(false);
        setUserAnswer("");
      } else {
        completeQuiz(correct);
      }
    }, 3000);
  };

  const completeQuiz = async (lastAnswerCorrect) => {
    const finalScore = score + (lastAnswerCorrect ? 1 : 0);
    
    try {
      // Update user progress for this skill
      const existingProgress = await UserProgress.filter({ skillId: currentSkill.id });
      const progressData = {
        skillId: currentSkill.id,
        completed: finalScore >= Math.ceil(questions.length * 0.6), // 60% to complete
        questionsAnswered: questions.length,
        correctAnswers: finalScore,
        lastPracticed: new Date().toISOString()
      };

      if (existingProgress.length > 0) {
        await UserProgress.update(existingProgress[0].id, progressData);
      } else {
        await UserProgress.create(progressData);
      }

      // Update daily progress
      const today = format(new Date(), 'yyyy-MM-dd');
      const dailyProgress = await DailyProgress.filter({ date: today });
      
      if (dailyProgress.length > 0) {
        const existing = dailyProgress[0];
        await DailyProgress.update(existing.id, {
          questionsAnswered: (existing.questionsAnswered || 0) + questions.length,
          correctAnswers: (existing.correctAnswers || 0) + finalScore,
          skillsPracticed: [...new Set([...(existing.skillsPracticed || []), currentSkill.id])]
        });
      } else {
        await DailyProgress.create({
          date: today,
          questionsAnswered: questions.length,
          correctAnswers: finalScore,
          skillsPracticed: [currentSkill.id]
        });
      }
    } catch (error) {
      console.error('Error updating progress:', error);
    }

    setTimeout(() => {
      setIsQuizComplete(true);
    }, 3000);
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setIsQuizComplete(false);
    setUserAnswer("");
  };

  const handleViewSkill = () => {
    navigate(createPageUrl(`Skills?skillId=${currentSkill.id}`));
  };

  const handleBackToSkills = () => {
    navigate(createPageUrl("Skills"));
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 flex items-center justify-center min-h-[400px]">
        <div className="text-gray-400">Loading practice session...</div>
      </div>
    );
  }

  if (!currentSkill || questions.length === 0) {
    return (
      <div className="p-4 md:p-8 max-w-4xl mx-auto">
        <Button
          variant="outline"
          onClick={() => navigate(createPageUrl("Skills"))}
          className="border-gray-600 text-gray-300 hover:bg-gray-700 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Skills
        </Button>
        
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg mb-4">
            No practice questions available for this skill yet.
          </p>
          <Button
            onClick={() => navigate(createPageUrl("Skills"))}
            className="bg-orange-500 hover:bg-orange-600"
          >
            Browse Other Skills
          </Button>
        </div>
      </div>
    );
  }

  if (isQuizComplete) {
    return (
      <div className="p-4 md:p-8 max-w-2xl mx-auto">
        <QuizResults
          skill={currentSkill}
          score={score}
          totalQuestions={questions.length}
          onRetry={handleRetry}
          onViewSkill={handleViewSkill}
          onBackToSkills={handleBackToSkills}
        />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={() => navigate(createPageUrl("Skills"))}
          className="border-gray-600 text-gray-300 hover:bg-gray-700 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Skills
        </Button>
        
        <h1 className="text-2xl font-bold text-white mb-2">Practice Quiz</h1>
        <p className="text-gray-400">{currentSkill.name}</p>
      </div>

      <QuizQuestion
        question={questions[currentQuestionIndex]}
        currentIndex={currentQuestionIndex}
        totalQuestions={questions.length}
        onAnswer={handleAnswer}
        showResult={showResult}
        isCorrect={isCorrect}
        userAnswer={userAnswer}
      />
    </div>
  );
}