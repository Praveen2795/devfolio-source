import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Blogs from './pages/Blogs';
import BlogPost from './pages/BlogPost';
import About from './pages/About';
import Contact from './pages/Contact';
import AIChatModal from './components/AIChatModal';
import CustomCursor from './components/CustomCursor';
import CelestialDust from './components/CelestialDust';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* Main container with fixed backgrounds */}
      <div className="min-h-screen text-slate-200 font-sans selection:bg-primary/30 selection:text-primary-100 relative overflow-hidden bg-[#020617]">
        
        {/* 1. Starfield Background (Canvas) */}
        <CelestialDust />
        
        {/* 2. Radial Vignette Overlay for better text readability */}
        <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_100%)] opacity-80"></div>

        {/* Global Cursor */}
        <CustomCursor />
        
        {/* Navigation */}
        <Navbar />

        {/* Page Content - Wrapped in relative z-10 to sit above stars and vignette */}
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogPost />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>

          {/* Global Footer */}
          <footer className="py-8 bg-[#020617]/50 backdrop-blur-sm border-t border-slate-800/50 text-center">
            <div className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Praveen. Powered by Generative AI.
            </div>
          </footer>
        </div>

        {/* AI Assistant */}
        <AIChatModal />
        
      </div>
    </BrowserRouter>
  );
};

export default App;