import React, { useState, useEffect } from "react";
import { Guide } from "@/api/entities";
import { UserPrefs } from "@/api/entities";
import { User } from "@/api/entities";
import SearchBar from "../components/dashboard/SearchBar";
import FeaturedGuides from "../components/dashboard/FeaturedGuides";
import RecentGuides from "../components/dashboard/RecentGuides";
import MaintenanceReminders from "../components/dashboard/MaintenanceReminders";

export default function Dashboard() {
  const [guides, setGuides] = useState([]);
  const [recentGuides, setRecentGuides] = useState([]);
  const [userPrefs, setUserPrefs] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [guidesData, userData] = await Promise.all([
        Guide.list(),
        User.me().catch(() => null)
      ]);
      
      setGuides(guidesData);
      setUser(userData);

      // Load user preferences
      if (userData) {
        const prefsData = await UserPrefs.filter({ created_by: userData.email });
        if (prefsData.length > 0) {
          setUserPrefs(prefsData[0]);
          
          // Load recent guides
          if (prefsData[0].recent && prefsData[0].recent.length > 0) {
            const recentGuidesData = guidesData.filter(guide => 
              prefsData[0].recent.includes(guide.id)
            );
            // Sort by recent order
            const sortedRecents = prefsData[0].recent.map(id =>
              recentGuidesData.find(guide => guide.id === id)
            ).filter(Boolean);
            setRecentGuides(sortedRecents);
          }
        }
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome{user?.full_name ? `, ${user.full_name.split(' ')[0]}` : ''}!
        </h1>
        <p className="text-gray-400">
          What needs fixing today?
        </p>
      </div>

      <SearchBar />

      <FeaturedGuides guides={guides} />

      <div className="grid lg:grid-cols-2 gap-8">
        <RecentGuides guides={recentGuides} />
        <MaintenanceReminders />
      </div>
    </div>
  );
}