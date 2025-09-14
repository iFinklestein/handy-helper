import React, { useState, useEffect } from "react";
import { User } from "@/api/entities";
import { UserPrefs } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, Save, Bell, Trash2, User as UserIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function SettingsPage() {
  const [user, setUser] = useState(null);
  const [userPrefs, setUserPrefs] = useState(null);
  const [reminderSettings, setReminderSettings] = useState({
    airFilter: true,
    smokeDetector: true,
    gutterCleaning: true,
    hvacMaintenance: true
  });
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await User.me();
      setUser(userData);

      // Load user preferences
      const prefsData = await UserPrefs.filter({ created_by: userData.email });
      if (prefsData.length > 0) {
        setUserPrefs(prefsData[0]);
        setReminderSettings(prefsData[0].reminderSettings || {
          airFilter: true,
          smokeDetector: true,
          gutterCleaning: true,
          hvacMaintenance: true
        });
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleReminderToggle = (setting) => {
    setReminderSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setMessage(null);

    try {
      if (userPrefs) {
        await UserPrefs.update(userPrefs.id, {
          reminderSettings: reminderSettings
        });
      } else {
        const newPrefs = await UserPrefs.create({
          favorites: [],
          recent: [],
          reminderSettings: reminderSettings
        });
        setUserPrefs(newPrefs);
      }

      setMessage({ type: 'success', text: 'Settings saved successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save settings. Please try again.' });
      console.error('Error saving settings:', error);
    }

    setIsSaving(false);
  };

  const handleClearFavorites = async () => {
    if (!userPrefs) return;

    try {
      await UserPrefs.update(userPrefs.id, { favorites: [] });
      setUserPrefs(prev => ({ ...prev, favorites: [] }));
      setMessage({ type: 'success', text: 'Favorites cleared successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      console.error('Error clearing favorites:', error);
    }
  };

  const handleClearRecents = async () => {
    if (!userPrefs) return;

    try {
      await UserPrefs.update(userPrefs.id, { recent: [] });
      setUserPrefs(prev => ({ ...prev, recent: [] }));
      setMessage({ type: 'success', text: 'Recent history cleared successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      console.error('Error clearing recents:', error);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Customize your Micro Handyman experience</p>
      </div>

      {message && (
        <Alert 
          className={`mb-6 ${
            message.type === 'success' 
              ? 'border-green-500/50 bg-green-500/10' 
              : 'border-red-500/50 bg-red-500/10'
          }`}
        >
          <AlertCircle className={`h-4 w-4 ${
            message.type === 'success' ? 'text-green-400' : 'text-red-400'
          }`} />
          <AlertDescription className={
            message.type === 'success' ? 'text-green-400' : 'text-red-400'
          }>
            {message.text}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6">
        {/* Profile Information */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <UserIcon className="w-5 h-5 text-cyan-400" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-gray-300">Name</Label>
                <p className="text-white mt-1">{user?.full_name || "Not set"}</p>
              </div>
              <div>
                <Label className="text-gray-300">Email</Label>
                <p className="text-white mt-1">{user?.email || "Not set"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Reminders */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Bell className="w-5 h-5 text-cyan-400" />
              Maintenance Reminders
            </CardTitle>
            <p className="text-gray-400 text-sm">Get notified when it's time for regular home maintenance</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-gray-300">Air Filter Changes</Label>
                  <p className="text-gray-500 text-sm">Monthly reminders to check/change HVAC filters</p>
                </div>
                <Switch
                  checked={reminderSettings.airFilter}
                  onCheckedChange={() => handleReminderToggle('airFilter')}
                />
              </div>

              <Separator className="bg-gray-700" />

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-gray-300">Smoke Detector Batteries</Label>
                  <p className="text-gray-500 text-sm">Semi-annual battery replacement reminders</p>
                </div>
                <Switch
                  checked={reminderSettings.smokeDetector}
                  onCheckedChange={() => handleReminderToggle('smokeDetector')}
                />
              </div>

              <Separator className="bg-gray-700" />

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-gray-300">Gutter Cleaning</Label>
                  <p className="text-gray-500 text-sm">Seasonal gutter maintenance reminders</p>
                </div>
                <Switch
                  checked={reminderSettings.gutterCleaning}
                  onCheckedChange={() => handleReminderToggle('gutterCleaning')}
                />
              </div>

              <Separator className="bg-gray-700" />

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-gray-300">HVAC Maintenance</Label>
                  <p className="text-gray-500 text-sm">Annual heating/cooling system checkups</p>
                </div>
                <Switch
                  checked={reminderSettings.hvacMaintenance}
                  onCheckedChange={() => handleReminderToggle('hvacMaintenance')}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Trash2 className="w-5 h-5 text-cyan-400" />
              Data Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Clear Favorites</Label>
                <p className="text-gray-500 text-sm">Remove all saved favorite guides</p>
                <Button
                  variant="outline"
                  onClick={handleClearFavorites}
                  className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  disabled={!userPrefs?.favorites?.length}
                >
                  Clear Favorites ({userPrefs?.favorites?.length || 0})
                </Button>
              </div>
              
              <div className="space-y-2">
                <Label className="text-gray-300">Clear Recent History</Label>
                <p className="text-gray-500 text-sm">Remove all recently viewed guides</p>
                <Button
                  variant="outline"
                  onClick={handleClearRecents}
                  className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  disabled={!userPrefs?.recent?.length}
                >
                  Clear Recents ({userPrefs?.recent?.length || 0})
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* App Information */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">App Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Version</span>
                <span className="text-white">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Theme</span>
                <span className="text-white">Dark Only</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-cyan-500 hover:bg-cyan-600 text-white min-w-32"
          >
            {isSaving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Settings
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}