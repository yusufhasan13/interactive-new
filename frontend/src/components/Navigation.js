import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Indoor LED', path: '/indoor-led' },
    { name: 'Outdoor LED', path: '/outdoor-led' },
    { name: 'Interactive', path: '/interactive' },
    { name: 'VR', path: '/vr' },
    { name: 'Fabrication', path: '/fabrication' },
    { name: 'Wayfinding', path: '/wayfinding' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        isScrolled ? 'glass-panel' : 'bg-transparent'
      }`}
      data-testid="main-navigation"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group" data-testid="nav-logo-link">
            <img
              src="https://customer-assets.emergentagent.com/job_media-fabtech/artifacts/mj6wlzhd_PHOTO-2025-11-24-16-49-11.jpg"
              alt="My Inbox Media"
              className="h-12 w-auto transition-transform duration-200 group-hover:scale-105"
            />
            <div className="hidden md:block">
              <div className="text-lg font-display font-bold text-white">My Inbox Media</div>
              <div className="text-xs text-[#00F0FF]">Architectural Technology</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-[rgba(0,240,255,0.15)] border-b-2 border-[#00F0FF]'
                      : 'text-[#E0E0E0] hover:text-white hover:bg-white/5'
                  }`}
                  data-testid={`main-nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg glass-panel glass-hover"
            data-testid="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-2 glass-panel rounded-b-2xl">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-[rgba(0,240,255,0.15)] border-l-4 border-[#00F0FF]'
                      : 'text-[#E0E0E0] hover:text-white hover:bg-white/5'
                  }`}
                  data-testid={`mobile-nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}