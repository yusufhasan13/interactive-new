import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import IndoorLEDPage from './pages/IndoorLEDPage';
import OutdoorLEDPage from './pages/OutdoorLEDPage';
import InteractivePage from './pages/InteractivePage';
import VRPage from './pages/VRPage';
import FabricationPage from './pages/FabricationPage';
import WayfindingPage from './pages/WayfindingPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import './App.css';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[linear-gradient(160deg,#050A14_0%,#0A1220_45%,#121212_100%)]">
        <Navigation />
        <Toaster richColors position="top-right" />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/indoor-led" element={<IndoorLEDPage />} />
          <Route path="/outdoor-led" element={<OutdoorLEDPage />} />
          <Route path="/interactive" element={<InteractivePage />} />
          <Route path="/vr" element={<VRPage />} />
          <Route path="/fabrication" element={<FabricationPage />} />
          <Route path="/wayfinding" element={<WayfindingPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </Router>
  );
}