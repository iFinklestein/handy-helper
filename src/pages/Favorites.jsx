import React, { useState, useEffect } from "react";
import { Guide } from "@/api/entities";
import { UserPrefs } from "@/api/entities";
import { User } from "@/api/entities";
import { Heart } from "lucide-react";
import GuideCard from "../components/guides/GuideCard";

export default function FavoritesPage() {
  const [favoriteGuides, setFavoriteGuides] = useState([]);
  const [userPrefs, setUserPrefs] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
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
          
          // Load favorite guides
          if (prefsData[0].favorites && prefsData[0].favorites.length > 0) {
            const favGuidesData = guidesData.filter(guide => 
              prefsData[0].favorites.includes(guide.id)
            );
            setFavoriteGuides(favGuidesData);
          }
        }
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
    setIsLoading(false);
  };

  const handleToggleFavorite = async (guideId) => {
    if (!user || !userPrefs) return;

    try {
      const currentFavorites = userPrefs.favorites || [];
      const updatedFavorites = currentFavorites.filter(id => id !== guideId);
      
      await UserPrefs.update(userPrefs.id, { favorites: updatedFavorites });
      setUserPrefs(prev => ({ ...prev, favorites: updatedFavorites }));
      setFavoriteGuides(prev => prev.filter(guide => guide.id !== guideId));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 flex items-center justify-center min-h-[400px]">
        <div className="text-gray-400">Loading favorites...</div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Heart className="w-8 h-8 text-red-400" />
          Favorite Guides
        </h1>
        <p className="text-gray-400">Your saved DIY guides for quick access</p>
      </div>

      {favoriteGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteGuides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              isFavorite={true}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg mb-2">No favorite guides yet</p>
          <p className="text-gray-500">
            Browse guides and click the heart icon to save them here
          </p>
        </div>
      )}
    </div>
  );
}