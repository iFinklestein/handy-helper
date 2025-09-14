import React, { useState, useEffect } from "react";
import { Guide } from "@/api/entities";
import { UserPrefs } from "@/api/entities";
import { User } from "@/api/entities";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Droplet, Zap, Wrench, Cpu, Shield, Calendar } from "lucide-react";
import GuideCard from "../components/guides/GuideCard";

const categories = [
  { name: "Plumbing", icon: Droplet, color: "text-blue-400" },
  { name: "Electrical", icon: Zap, color: "text-yellow-400" },
  { name: "Hardware", icon: Wrench, color: "text-green-400" },
  { name: "Appliances", icon: Cpu, color: "text-purple-400" },
  { name: "Safety", icon: Shield, color: "text-red-400" },
  { name: "Seasonal", icon: Calendar, color: "text-orange-400" }
];

export default function CategoriesPage() {
  const [guides, setGuides] = useState([]);
  const [userPrefs, setUserPrefs] = useState(null);
  const [user, setUser] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadData();
    
    // Check URL params for category or search
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');
    
    if (category) {
      setSelectedCategory(category);
    }
    if (search) {
      setSearchTerm(search);
    }
  }, []);

  const loadData = async () => {
    try {
      const [guidesData, userData] = await Promise.all([
        Guide.list(),
        User.me().catch(() => null)
      ]);
      
      setGuides(guidesData);
      setUser(userData);

      if (userData) {
        const prefsData = await UserPrefs.filter({ created_by: userData.email });
        if (prefsData.length > 0) {
          setUserPrefs(prefsData[0]);
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleToggleFavorite = async (guideId) => {
    if (!user) return;

    try {
      let updatedFavorites;
      if (userPrefs) {
        const currentFavorites = userPrefs.favorites || [];
        if (currentFavorites.includes(guideId)) {
          updatedFavorites = currentFavorites.filter(id => id !== guideId);
        } else {
          updatedFavorites = [...currentFavorites, guideId];
        }
        
        await UserPrefs.update(userPrefs.id, { favorites: updatedFavorites });
        setUserPrefs(prev => ({ ...prev, favorites: updatedFavorites }));
      } else {
        const newPrefs = await UserPrefs.create({
          favorites: [guideId],
          recent: [],
          reminderSettings: {
            airFilter: true,
            smokeDetector: true,
            gutterCleaning: true,
            hvacMaintenance: true
          }
        });
        setUserPrefs(newPrefs);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const filteredGuides = guides.filter(guide => {
    const matchesCategory = !selectedCategory || guide.category === selectedCategory;
    const matchesSearch = !searchTerm || 
      guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.safetyTip.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.tools?.some(tool => tool.toLowerCase().includes(searchTerm.toLowerCase())) ||
      guide.parts?.some(part => part.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  if (selectedCategory || searchTerm) {
    return (
      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => {
              setSelectedCategory(null);
              setSearchTerm("");
            }}
            className="text-cyan-400 hover:text-cyan-300 mb-4"
          >
            ← Back to Categories
          </button>
          
          <h1 className="text-3xl font-bold text-white mb-2">
            {selectedCategory ? `${selectedCategory} Guides` : `Search Results`}
          </h1>
          {searchTerm && (
            <p className="text-gray-400">Results for "{searchTerm}"</p>
          )}
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search guides..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              isFavorite={userPrefs?.favorites?.includes(guide.id) || false}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>

        {filteredGuides.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              No guides found matching your criteria
            </p>
          </div>
        )}
      </div>
    );
  }

  const getGuidesInCategory = (categoryName) => {
    return guides.filter(guide => guide.category === categoryName).length;
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Categories</h1>
        <p className="text-gray-400">Browse guides by category</p>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search all guides..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const guideCount = getGuidesInCategory(category.name);
          const IconComponent = category.icon;
          
          return (
            <Card
              key={category.name}
              className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors duration-200 cursor-pointer group"
              onClick={() => setSelectedCategory(category.name)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center`}>
                    <IconComponent className={`w-6 h-6 ${category.color}`} />
                  </div>
                  <Badge variant="outline" className="border-gray-600 text-gray-400">
                    {guideCount} guides
                  </Badge>
                </div>
                
                <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  {category.name === "Plumbing" && "Pipes, faucets, drains, and water fixtures"}
                  {category.name === "Electrical" && "Switches, outlets, breakers, and lighting"}
                  {category.name === "Hardware" && "Doors, windows, locks, and mechanical fixes"}
                  {category.name === "Appliances" && "Kitchen, laundry, and household appliances"}
                  {category.name === "Safety" && "Smoke detectors, security, and prevention"}
                  {category.name === "Seasonal" && "Maintenance schedules and weather prep"}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}