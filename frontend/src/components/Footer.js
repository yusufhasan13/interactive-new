import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

export default function Footer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast.success('Thank you! We\'ll get back to you soon.', {
        description: 'Your query has been received.',
      });
      setFormData({ name: '', email: '', message: '' });
      setLoading(false);
    }, 1000);
  };

  const products = [
    { name: 'Indoor LED', path: '/indoor-led' },
    { name: 'Outdoor LED', path: '/outdoor-led' },
    { name: 'Interactive AI', path: '/interactive' },
    { name: 'VR & Immersive', path: '/vr' },
    { name: 'Advanced Hardware', path: '/advanced-hardware' },
    { name: 'Wayfinding', path: '/wayfinding' },
  ];

  const pages = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const countries = [
    { flag: '🇮🇳', name: 'India' },
    { flag: '🇦🇪', name: 'UAE' },
    { flag: '🇨🇦', name: 'Canada' },
    { flag: '🇺🇸', name: 'USA' },
    { flag: '🇸🇦', name: 'KSA' },
    { flag: '🇪🇬', name: 'Egypt' },
    { flag: '🇦🇺', name: 'Australia' },
    { flag: '🇶🇦', name: 'Qatar' },
  ];

  return (
    <footer className="footer-gradient text-white" data-testid="main-footer">
      {/* Main Footer Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <img
              src="https://customer-assets.emergentagent.com/job_media-fabtech/artifacts/mj6wlzhd_PHOTO-2025-11-24-16-49-11.jpg"
              alt="MiM Global Trading"
              className="h-12 w-auto mb-4 brightness-0 invert"
            />
            <h3 className="text-xl font-display font-bold mb-3">MiM Global Trading</h3>
            <p className="text-gray-200 mb-4 text-sm leading-relaxed">
              A subsidiary of My Inbox Media. 16 years of excellence in architectural technology and LED solutions.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all duration-300" data-testid="footer-social-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all duration-300" data-testid="footer-social-twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all duration-300" data-testid="footer-social-linkedin">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all duration-300" data-testid="footer-social-instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-display font-bold mb-4">Products & Services</h4>
            <ul className="space-y-2">
              {products.map((product) => (
                <li key={product.path}>
                  <Link
                    to={product.path}
                    className="text-gray-200 hover:text-white text-sm transition-colors duration-300"
                    data-testid={`footer-product-${product.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {pages.map((page) => (
                <li key={page.path}>
                  <Link
                    to={page.path}
                    className="text-gray-200 hover:text-white text-sm transition-colors duration-300"
                    data-testid={`footer-page-${page.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {page.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-3">Global Presence</h4>
              <div className="flex flex-wrap gap-2">
                {countries.map((country) => (
                  <span
                    key={country.name}
                    className="text-xl hover:scale-125 transition-transform duration-300 cursor-pointer"
                    title={country.name}
                  >
                    {country.flag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-display font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <span className="text-gray-200 text-sm">Sharjah, UAE<br />Global Operations in 8 Countries</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
                <span className="text-gray-200 text-sm">+971 XX XXX XXXX</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
                <span className="text-gray-200 text-sm">info@mimglobal.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Query Form Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-display font-bold mb-2">Send Us a Query</h3>
          <p className="text-gray-200 mb-6">Have a question? Fill out the form and we'll get back to you within 24 hours.</p>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Your Name *</label>
              <Input
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                data-testid="footer-form-name-input"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Your Email *</label>
              <Input
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                data-testid="footer-form-email-input"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-medium">Your Message *</label>
              <Textarea
                placeholder="Tell us about your project or query..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="min-h-[120px] bg-white/20 border-white/30 text-white placeholder:text-gray-300"
                data-testid="footer-form-message-input"
              />
            </div>
            <div className="md:col-span-2">
              <Button
                type="submit"
                disabled={loading}
                className="bg-white text-[#1e3a8a] hover:bg-gray-100 font-semibold"
                data-testid="footer-form-submit-button"
              >
                {loading ? (
                  'Sending...'
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Query
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-200 text-sm">
              © {new Date().getFullYear()} MiM Global Trading. A subsidiary of My Inbox Media. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="#" className="text-gray-200 hover:text-white text-sm transition-colors">Privacy Policy</Link>
              <Link to="#" className="text-gray-200 hover:text-white text-sm transition-colors">Terms of Service</Link>
              <Link to="#" className="text-gray-200 hover:text-white text-sm transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
