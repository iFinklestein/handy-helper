import React, { useState, useEffect } from "react";
import { Guide } from "@/api/entities";
import { UserPrefs } from "@/api/entities";
import { User } from "@/api/entities";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import GuideDetail from "../components/guides/GuideDetail";

export default function GuidePage() {
  const navigate = useNavigate();
  const [guide, setGuide] = useState(null);
  const [userPrefs, setUserPrefs] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadGuide();
  }, []);

  const loadGuide = async () => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const guideId = urlParams.get('id');
      
      if (!guideId) {
        navigate(createPageUrl("Categories"));
        return;
      }

      const [guidesData, userData] = await Promise.all([
        Guide.list(),
        User.me().catch(() => null)
      ]);

      const guideData = guidesData.find(g => g.id === guideId);
      if (!guideData) {
        navigate(createPageUrl("Categories"));
        return;
      }

      setGuide(guideData);
      setUser(userData);

      if (userData) {
        // Load user preferences
        const prefsData = await UserPrefs.filter({ created_by: userData.email });
        let currentPrefs;
        
        if (prefsData.length > 0) {
          currentPrefs = prefsData[0];
          setUserPrefs(currentPrefs);
        }

        // Add to recent guides
        const recentGuides = currentPrefs?.recent || [];
        const updatedRecent = [guideId, ...recentGuides.filter(id => id !== guideId)].slice(0, 10);
        
        if (currentPrefs) {
          await UserPrefs.update(currentPrefs.id, { recent: updatedRecent });
          setUserPrefs(prev => ({ ...prev, recent: updatedRecent }));
        } else {
          const newPrefs = await UserPrefs.create({
            favorites: [],
            recent: updatedRecent,
            reminderSettings: {
              airFilter: true,
              smokeDetector: true,
              gutterCleaning: true,
              hvacMaintenance: true
            }
          });
          setUserPrefs(newPrefs);
        }
      }
    } catch (error) {
      console.error('Error loading guide:', error);
      navigate(createPageUrl("Categories"));
    }
    setIsLoading(false);
  };

  const handleToggleFavorite = async (guideId) => {
    if (!user || !userPrefs) return;

    try {
      const currentFavorites = userPrefs.favorites || [];
      let updatedFavorites;
      
      if (currentFavorites.includes(guideId)) {
        updatedFavorites = currentFavorites.filter(id => id !== guideId);
      } else {
        updatedFavorites = [...currentFavorites, guideId];
      }
      
      await UserPrefs.update(userPrefs.id, { favorites: updatedFavorites });
      setUserPrefs(prev => ({ ...prev, favorites: updatedFavorites }));
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 flex items-center justify-center min-h-[400px]">
        <div className="text-gray-400">Loading guide...</div>
      </div>
    );
  }

  if (!guide) {
    return (
      <div className="p-4 md:p-8 text-center">
        <p className="text-gray-400 text-lg">Guide not found</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      <GuideDetail
        guide={guide}
        isFavorite={userPrefs?.favorites?.includes(guide.id) || false}
        onBack={handleBack}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}