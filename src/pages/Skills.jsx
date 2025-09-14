import React, { useState, useEffect } from "react";
import { Skill } from "@/api/entities";
import { UserProgress } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import SkillCard from "../components/skills/SkillCard";
import SkillDetail from "../components/skills/SkillDetail";

export default function SkillsPage() {
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [progressData, setProgressData] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Plumbing", "Electrical", "General Repairs", "Safety", "Tools"];

  useEffect(() => {
    loadSkills();
    loadProgress();
    
    // Check URL params for skillId
    const urlParams = new URLSearchParams(window.location.search);
    const skillId = urlParams.get('skillId');
    if (skillId) {
      loadSkillById(skillId);
    }
  }, []);

  const loadSkills = async () => {
    try {
      const skillsData = await Skill.list();
      setSkills(skillsData);
    } catch (error) {
      console.error('Error loading skills:', error);
    }
  };

  const loadProgress = async () => {
    try {
      const progress = await UserProgress.list();
      setProgressData(progress);
    } catch (error) {
      console.error('Error loading progress:', error);
    }
  };

  const loadSkillById = async (skillId) => {
    try {
      const skillsData = await Skill.list();
      const skill = skillsData.find(s => s.id === skillId);
      if (skill) {
        setSelectedSkill(skill);
      }
    } catch (error) {
      console.error('Error loading skill:', error);
    }
  };

  const filteredSkills = skills.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         skill.tip.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || skill.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleViewSkill = (skill) => {
    setSelectedSkill(skill);
  };

  const handleStartQuiz = (skill) => {
    navigate(createPageUrl(`Practice?skillId=${skill.id}`));
  };

  const handleBack = () => {
    setSelectedSkill(null);
  };

  if (selectedSkill) {
    return (
      <div className="p-4 md:p-8">
        <SkillDetail
          skill={selectedSkill}
          onBack={handleBack}
          onStartQuiz={handleStartQuiz}
        />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Skills Library</h1>
        <p className="text-gray-400">
          Master essential handyman skills with step-by-step guides
        </p>
      </div>

      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          />
        </div>

        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="bg-gray-800 border-gray-700">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white text-gray-400"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill) => {
          const progress = progressData.find(p => p.skillId === skill.id);
          return (
            <SkillCard
              key={skill.id}
              skill={skill}
              progress={progress}
              onViewSkill={handleViewSkill}
              onStartQuiz={handleStartQuiz}
            />
          );
        })}
      </div>

      {filteredSkills.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">
            No skills found matching your criteria
          </p>
        </div>
      )}
    </div>
  );
}