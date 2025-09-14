import Layout from "./Layout.jsx";

import Dashboard from "./Dashboard";

import Skills from "./Skills";

import Practice from "./Practice";

import Progress from "./Progress";

import Settings from "./Settings";

import Categories from "./Categories";

import Guide from "./Guide";

import Favorites from "./Favorites";

import Recents from "./Recents";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Dashboard: Dashboard,
    
    Skills: Skills,
    
    Practice: Practice,
    
    Progress: Progress,
    
    Settings: Settings,
    
    Categories: Categories,
    
    Guide: Guide,
    
    Favorites: Favorites,
    
    Recents: Recents,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Dashboard />} />
                
                
                <Route path="/Dashboard" element={<Dashboard />} />
                
                <Route path="/Skills" element={<Skills />} />
                
                <Route path="/Practice" element={<Practice />} />
                
                <Route path="/Progress" element={<Progress />} />
                
                <Route path="/Settings" element={<Settings />} />
                
                <Route path="/Categories" element={<Categories />} />
                
                <Route path="/Guide" element={<Guide />} />
                
                <Route path="/Favorites" element={<Favorites />} />
                
                <Route path="/Recents" element={<Recents />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}