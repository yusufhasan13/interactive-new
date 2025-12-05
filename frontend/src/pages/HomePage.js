import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Building2, Sparkles, Eye, Layers, Signpost, ShieldCheck, Leaf, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function HomePage() {
  const services = [
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'Indoor LED',
      description: 'Zero-bezel immersion with P1.5-P2.5 pixel pitch',
      path: '/indoor-led',
      bgColor: 'from-blue-500/20 to-cyan-500/20',
      iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-500',
      iconColor: 'text-white',
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'Outdoor LED',
      description: 'Built for desert sun, IP65-rated durability',
      path: '/outdoor-led',
      bgColor: 'from-red-500/20 to-orange-500/20',
      iconBg: 'bg-gradient-to-br from-red-500 to-orange-500',
      iconColor: 'text-white',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Interactive AI',
      description: 'Generative AI experiences that engage',
      path: '/interactive',
      bgColor: 'from-purple-500/20 to-pink-500/20',
      iconBg: 'bg-gradient-to-br from-purple-500 to-pink-500',
      iconColor: 'text-white',
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'VR & Immersive',
      description: 'Step inside the pixel with VR environments',
      path: '/vr',
      bgColor: 'from-indigo-500/20 to-purple-500/20',
      iconBg: 'bg-gradient-to-br from-indigo-500 to-purple-500',
      iconColor: 'text-white',
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Advanced Hardware',
      description: 'Transparent LED (Glass/Mesh) | Flexible & Curved LED | COB (Chip-on-Board) Technology',
      path: '/advanced-hardware',
      bgColor: 'from-emerald-500/20 to-teal-500/20',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-500',
      iconColor: 'text-white',
    },
    {
      icon: <Signpost className="w-8 h-8" />,
      title: 'Wayfinding',
      description: 'Strategic navigation for built environments',
      path: '/wayfinding',
      bgColor: 'from-amber-500/20 to-yellow-500/20',
      iconBg: 'bg-gradient-to-br from-amber-500 to-yellow-500',
      iconColor: 'text-white',
    },
  ];

  const clients = ['Nike', 'Adidas', 'Danube Properties', 'Mashreq Bank', 'Radisson Blu', 'Rivoli', 'Rado'];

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
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-[90vh] flex items-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #ffffff 100%)',
        }}
        data-testid="hero-section"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Hero Content - Left Side */}
            <div className="order-2 lg:order-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                {/* 16 Years Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-6 py-3 mb-6 outline-box rounded-full"
                >
                  <Globe className="w-5 h-5 text-[#1e3a8a]" />
                  <span className="text-sm font-semibold text-black">16 Years of Global Excellence</span>
                </motion.div>

                <h1
                  className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-black mb-6 tracking-tight"
                  data-testid="hero-title"
                >
                  Constructing the Future.
                  <br />
                  <span className="gradient-text">Illuminating the Now.</span>
                </h1>
                
                <p className="text-lg sm:text-xl text-gray-800 max-w-3xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                  <strong className="text-black">M!M Global Trading: Where Vision Meets Technology.</strong>
                  <br />
                  Backed by the legacy of My Inbox Media®, we bridge the physical and digital worlds. 
                  We combine ultra-fine pitch LED technology with adaptive AI to create environments 
                  that react, engage, and inspire.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-8">
                  <Link to="/contact">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-[#1e3a8a] to-[#1e40af] hover:from-[#1e3a8a] hover:to-[#2563eb] hover:shadow-2xl text-white font-semibold shadow-xl transition-all duration-300 hover:scale-105 glow-blue"
                      data-testid="hero-primary-cta-button"
                    >
                      Book a Demo
                    </Button>
                  </Link>
                  <Link to="/portfolio">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-[#991b1b] to-[#b91c1c] hover:from-[#991b1b] hover:to-[#dc2626] hover:shadow-2xl text-white font-semibold shadow-xl transition-all duration-300 hover:scale-105 glow-red"
                      data-testid="hero-secondary-cta-button"
                    >
                      View Portfolio
                    </Button>
                  </Link>
                </div>

                {/* Country Flags - 40% Larger */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="outline-box max-w-fit mx-auto lg:mx-0 p-6"
                >
                  <div className="flex flex-wrap gap-6 justify-center items-center">
                    {countries.map((country, index) => (
                      <motion.div
                        key={country.name}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                        className="flex flex-col items-center gap-1.5 group cursor-pointer"
                      >
                        <span className="text-4xl transform group-hover:scale-125 transition-transform duration-300">
                          {country.flag}
                        </span>
                        <span className="text-base text-black font-semibold">{country.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* High Res LED Screen Display - Right Side */}
            <div className="order-1 lg:order-2 relative h-[400px] lg:h-[600px] w-full flex items-center justify-center lg:pl-10">
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-8 border-slate-900 shadow-2xl shadow-blue-900/20 bg-black group transform hover:rotate-1 transition-transform duration-700">
                {/* Main Screen Image */}
                <img 
                  src="https://customer-assets.emergentagent.com/job_leddesigns/artifacts/davez100_IMG_2944.jpg" 
                  alt="MIM LED Display Showroom - High Resolution Screens" 
                  className="w-full h-full object-cover object-right group-hover:scale-110 transition-transform duration-1000"
                  style={{ objectPosition: 'right center' }}
                />
                
                {/* Screen Mesh/Pixel Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/10 pointer-events-none" />
                
                {/* Floating Tech Specs Badge - 82.8% Size (15% bigger than 72%) */}
                <div className="absolute bottom-8 left-8 glass-panel p-2.5 rounded-lg border border-white/10 bg-black/60 backdrop-blur-xl origin-bottom-left" style={{ transform: 'scale(0.828)' }}>
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-1 h-1 rounded-full bg-[#E63E11] animate-pulse" />
                    <div className="text-[#00C2D1] text-[6px] font-bold uppercase tracking-widest">Live Display</div>
                  </div>
                  <div className="text-white text-[9px] font-bold font-display mb-0.5">P0.9 MicroLED</div>
                  <div className="text-slate-300 text-[6px]">8K Resolution • 120Hz • HDR10+</div>
                </div>
              </div>
              
              {/* Ambient Glow behind the screen */}
              <div className="absolute -inset-4 bg-blue-600/20 blur-3xl -z-10 rounded-full opacity-70" />
            </div>

          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-16 md:py-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="outline-box float-delay-1 hover:shadow-2xl transition-all duration-400">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mb-4">
              <ShieldCheck className="w-8 h-8 text-[#1e3a8a]" />
            </div>
            <h3 className="text-xl font-display font-bold text-black mb-3">Precision Engineering</h3>
            <p className="text-gray-900 leading-relaxed">ISO 9001:2015 certified fabrication with quality assurance at every step.</p>
          </div>
          <div className="outline-box float-delay-2 hover:shadow-2xl transition-all duration-400">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-[#991b1b]" />
            </div>
            <h3 className="text-xl font-display font-bold text-black mb-3">Immersive Tech</h3>
            <p className="text-gray-900 leading-relaxed">Micro-LEDs, VR environments, and Generative AI experiences.</p>
          </div>
          <div className="outline-box float-delay-3 hover:shadow-2xl transition-all duration-400">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-red-100 flex items-center justify-center mb-4">
              <Leaf className="w-8 h-8 text-[#1e3a8a]" />
            </div>
            <h3 className="text-xl font-display font-bold text-black mb-3">Green Commitment</h3>
            <p className="text-gray-900 leading-relaxed">US Green Building Council Member with eco-friendly solutions.</p>
          </div>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-black mb-4">
            Comprehensive Solutions
          </h2>
          <p className="text-lg text-gray-900 max-w-2xl mx-auto">
            From concept to commissioning, we deliver architectural technology at scale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.path}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={service.path} className="block h-full">
                <Card
                  className={`relative border-0 h-full group cursor-pointer hover:shadow-2xl transition-all duration-500 overflow-hidden bg-gradient-to-br ${service.bgColor} backdrop-blur-xl hover:-translate-y-2 hover:scale-105`}
                  data-testid={`service-card-${service.title.toLowerCase().replace(/[\s&]/g, '-')}`}
                >
                  {/* Glassmorphism Background */}
                  <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
                  
                  <CardHeader className="relative z-10">
                    <div
                      className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${service.iconBg} shadow-lg`}
                    >
                      <div className={service.iconColor}>
                        {service.icon}
                      </div>
                    </div>
                    <CardTitle className="text-black font-display text-xl mb-3 group-hover:text-[#1e3a8a] transition-colors">{service.title}</CardTitle>
                    <CardDescription className="text-gray-800 font-medium leading-relaxed">{service.description}</CardDescription>
                  </CardHeader>
                  
                  {/* Border Glow Effect */}
                  <div className="absolute inset-0 border-2 border-white/30 rounded-xl group-hover:border-white/50 transition-all duration-500 pointer-events-none" />
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Clients */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-50 to-red-50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-4">
              Trusted by Leading Brands
            </h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-6">
            {clients.map((client, index) => (
              <motion.div
                key={client}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`outline-box float-delay-${index + 1} hover:shadow-xl transition-all duration-300 cursor-pointer`}
                data-testid={`client-${client.toLowerCase().replace(' ', '-')}`}
              >
                <span className="text-black font-semibold">{client}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
