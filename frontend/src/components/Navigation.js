import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainNavLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ];

  const serviceLinks = [
    { name: 'Indoor LED', path: '/indoor-led' },
    { name: 'Outdoor LED', path: '/outdoor-led' },
    { name: 'Interactive', path: '/interactive' },
    { name: 'VR', path: '/vr' },
    { name: 'Advanced Hardware', path: '/advanced-hardware' },
    { name: 'Wayfinding', path: '/wayfinding' },
  ];

  const otherNavLinks = [
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  const isServiceActive = serviceLinks.some(link => location.pathname === link.path);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-200'
          : 'bg-transparent'
      }`}
      data-testid="main-navigation"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group" data-testid="nav-logo-link">
            <img
              src="https://customer-assets.emergentagent.com/job_media-fabtech/artifacts/mj6wlzhd_PHOTO-2025-11-24-16-49-11.jpg"
              alt="MiM Global Trading"
              className="h-12 w-auto transition-transform duration-300 group-hover:scale-110"
            />
            <div className="hidden md:block">
              <div className="text-lg font-display font-bold text-black">MiM Global Trading</div>
              <div className="text-xs gradient-text font-semibold">A My Inbox Media Company</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {/* Main Nav Links (Home, About Us) */}
            {mainNavLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-500 ease-out ${
                    isActive
                      ? 'text-white bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] shadow-lg shadow-blue-500/30 border border-blue-400/20'
                      : 'text-gray-800 bg-white/80 hover:text-black hover:bg-gradient-to-br hover:from-white hover:to-blue-50 hover:shadow-lg hover:shadow-blue-200/50 border border-gray-200/50 hover:border-blue-300/50'
                  } hover:animate-float backdrop-blur-sm`}
                  data-testid={`main-nav-link-${link.name.toLowerCase().replace(/\s/g, '-')}`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent rounded-2xl blur-sm"></div>
                  )}
                </Link>
              );
            })}

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className={`relative px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-500 ease-out flex items-center gap-2 ${
                  isServiceActive
                    ? 'text-white bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] shadow-lg shadow-blue-500/30 border border-blue-400/20'
                    : 'text-gray-800 bg-white/80 hover:text-black hover:bg-gradient-to-br hover:from-white hover:to-blue-50 hover:shadow-lg hover:shadow-blue-200/50 border border-gray-200/50 hover:border-blue-300/50'
                } hover:animate-float backdrop-blur-sm`}
                data-testid="main-nav-products-dropdown"
              >
                <span className="relative z-10">Products</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                {isServiceActive && (
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent rounded-2xl blur-sm"></div>
                )}
              </button>

              {/* Dropdown Menu */}
              {isServicesOpen && (
                <div 
                  className="absolute top-full left-0 pt-2 z-50"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <div className="w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden">
                    {serviceLinks.map((link) => {
                      const isActive = location.pathname === link.path;
                      return (
                        <Link
                          key={link.path}
                          to={link.path}
                          className={`block px-5 py-3 text-sm font-medium transition-all duration-300 ${
                            isActive
                              ? 'text-white bg-gradient-to-r from-[#1e3a8a] to-[#2563eb]'
                              : 'text-gray-800 hover:text-black hover:bg-blue-50'
                          }`}
                          data-testid={`products-dropdown-${link.name.toLowerCase().replace(/\s/g, '-')}`}
                        >
                          {link.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Other Nav Links (Portfolio, Contact) */}
            {otherNavLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-500 ease-out ${
                    isActive
                      ? 'text-white bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] shadow-lg shadow-blue-500/30 border border-blue-400/20'
                      : 'text-gray-800 bg-white/80 hover:text-black hover:bg-gradient-to-br hover:from-white hover:to-blue-50 hover:shadow-lg hover:shadow-blue-200/50 border border-gray-200/50 hover:border-blue-300/50'
                  } hover:animate-float backdrop-blur-sm`}
                  data-testid={`main-nav-link-${link.name.toLowerCase().replace(/\s/g, '-')}`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent rounded-2xl blur-sm"></div>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white shadow-md hover:shadow-lg transition-all duration-300"
            data-testid="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-black" />
            ) : (
              <Menu className="w-6 h-6 text-black" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-2 bg-white/95 backdrop-blur-xl rounded-b-2xl shadow-2xl border border-gray-100">
            {/* Home */}
            {mainNavLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-black bg-gradient-to-r from-blue-50 to-blue-100 shadow-md border-l-4 border-[#1e3a8a]'
                      : 'text-gray-800 hover:text-black hover:bg-gray-50'
                  }`}
                  data-testid={`mobile-nav-link-${link.name.toLowerCase().replace(/\s/g, '-')}`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Products with nested items */}
            <div>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isServiceActive
                    ? 'text-black bg-gradient-to-r from-blue-50 to-blue-100 shadow-md border-l-4 border-[#1e3a8a]'
                    : 'text-gray-800 hover:text-black hover:bg-gray-50'
                }`}
                data-testid="mobile-nav-products-toggle"
              >
                <span>Products</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isServicesOpen && (
                <div className="ml-4 mt-2 space-y-1">
                  {serviceLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                          isActive
                            ? 'text-[#1e3a8a] bg-blue-50 font-semibold'
                            : 'text-gray-700 hover:text-black hover:bg-gray-50'
                        }`}
                        data-testid={`mobile-products-link-${link.name.toLowerCase().replace(/\s/g, '-')}`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Portfolio, Contact */}
            {otherNavLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-black bg-gradient-to-r from-blue-50 to-blue-100 shadow-md border-l-4 border-[#1e3a8a]'
                      : 'text-gray-800 hover:text-black hover:bg-gray-50'
                  }`}
                  data-testid={`mobile-nav-link-${link.name.toLowerCase().replace(/\s/g, '-')}`}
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