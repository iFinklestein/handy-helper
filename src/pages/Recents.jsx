import React, { useState, useEffect } from "react";
import { Guide } from "@/api/entities";
import { UserPrefs } from "@/api/entities";
import { User } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Clock, Trash2 } from "lucide-react";
import GuideCard from "../components/guides/GuideCard";

export default function RecentsPage() {
  const [recentGuides, setRecentGuides] = useState([]);
  const [userPrefs, setUserPrefs] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadRecents();
  }, []);

  const loadRecents = async () => {
    try {
      const [guidesData, userData] = await Promise.all([
        Guide.list(),
        User.me().catch(() => null)
      ]);
      
      setUser(userData);

      if (userData) {
        const prefsData = await UserPrefs.filter({ created_by: userData.email });
        if (prefsData.length > 0) {
          setUserPrefs(prefsData[0]);
          
          // Load recent guides in order
          if (prefsData[0].recent && prefsData[0].recent.length > 0) {
            const recentGuidesData = prefsData[0].recent.map(id =>
              guidesData.find(guide => guide.id === id)
            ).filter(Boolean);
            setRecentGuides(recentGuidesData);
          }
        }
      }
    } catch (error) {
      console.error('Error loading recents:', error);
    }
    setIsLoading(false);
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

  const handleClearRecents = async () => {
    if (!userPrefs) return;

    try {
      await UserPrefs.update(userPrefs.id, { recent: [] });
      setUserPrefs(prev => ({ ...prev, recent: [] }));
      setRecentGuides([]);
    } catch (error) {
      console.error('Error clearing recents:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 flex items-center justify-center min-h-[400px]">
        <div className="text-gray-400">Loading recent guides...</div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Clock className="w-8 h-8 text-cyan-400" />
            Recent Guides
          </h1>
          <p className="text-gray-400">Guides you've viewed recently</p>
        </div>
        
        {recentGuides.length > 0 && (
          <Button
            variant="outline"
            onClick={handleClearRecents}
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      {recentGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentGuides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              isFavorite={userPrefs?.favorites?.includes(guide.id) || false}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Clock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg mb-2">No recent guides</p>
          <p className="text-gray-500">
            Guides you view will appear here for quick access
          </p>
        </div>
      )}
    </div>
  );
}