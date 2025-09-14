
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Home, 
  Grid3X3, 
  Heart, 
  Clock, 
  Settings,
  Wrench,
  Lightbulb
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: Home,
  },
  {
    title: "Categories",
    url: createPageUrl("Categories"),
    icon: Grid3X3,
  },
  {
    title: "Favorites",
    url: createPageUrl("Favorites"),
    icon: Heart,
  },
  {
    title: "Recents",
    url: createPageUrl("Recents"),
    icon: Clock,
  },
  {
    title: "Settings",
    url: createPageUrl("Settings"),
    icon: Settings,
  },
];

const quickTips = [
  "Always turn off power before electrical work",
  "Measure twice, cut once",
  "Right tool for the right job",
  "Safety first, project second",
  "When in doubt, call a professional",
  "Clean as you go"
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [currentTip, setCurrentTip] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip(prev => (prev + 1) % quickTips.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <SidebarProvider>
        <div className="flex w-full">
          <Sidebar className="border-r border-gray-800 bg-gray-950">
            <SidebarHeader className="border-b border-gray-800 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-lg text-white">Micro Handyman</h2>
                  <p className="text-sm text-gray-400">Pocket DIY Helper</p>
                </div>
              </div>
            </SidebarHeader>
            
            <SidebarContent className="p-4">
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navigationItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton 
                          asChild 
                          className={`hover:bg-gray-800 hover:text-cyan-400 transition-colors duration-200 rounded-lg mb-1 ${
                            location.pathname === item.url ? 'bg-gray-800 text-cyan-400' : 'text-gray-300'
                          }`}
                        >
                          <Link to={item.url} className="flex items-center gap-3 px-3 py-3">
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              
              <div className="mt-8 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-cyan-400" />
                  <span className="font-medium text-sm">Quick Tip</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {quickTips[currentTip]}
                </p>
              </div>
            </SidebarContent>
          </Sidebar>

          <main className="flex-1 flex flex-col min-h-screen">
            <header className="bg-gray-950 border-b border-gray-800 px-6 py-4 md:hidden">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="text-gray-400 hover:text-white hover:bg-gray-800 p-2 rounded-lg transition-colors duration-200" />
                <h1 className="text-xl font-semibold">Micro Handyman</h1>
              </div>
            </header>
            
            <div className="flex-1 bg-gray-900">
              {children}
            </div>
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
