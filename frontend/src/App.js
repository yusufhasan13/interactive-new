import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import IndoorLEDPage from './pages/IndoorLEDPage';
import OutdoorLEDPage from './pages/OutdoorLEDPage';
import InteractivePage from './pages/InteractivePage';
import VRPage from './pages/VRPage';

import AdvancedHardwarePage from './pages/AdvancedHardwarePage';
import WayfindingPage from './pages/WayfindingPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen">
        <Navigation />
        <Toaster richColors position="top-right" />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/indoor-led" element={<IndoorLEDPage />} />
          <Route path="/outdoor-led" element={<OutdoorLEDPage />} />
          <Route path="/interactive" element={<InteractivePage />} />
          <Route path="/vr" element={<VRPage />} />
          <Route path="/advanced-hardware" element={<AdvancedHardwarePage />} />
          <Route path="/wayfinding" element={<WayfindingPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}