import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Eye, Waves, Zap, Wrench, CreditCard, Palette } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';

export default function AdvancedHardwarePage() {
  const hardware = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'Transparent LED (Glass/Mesh)',
      description: 'For retail storefronts and building facades where natural light and visibility are needed. Great for luxury retail showcasing products while displaying dynamic content.',
      bgColor: 'from-blue-500/20 to-cyan-500/20',
      iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    },
    {
      icon: <Waves className="w-6 h-6" />,
      title: 'Flexible & Curved LED',
      description: 'Wrap columns, create waves, or build non-standard shapes. Perfect for architectural installations requiring unique geometries and creative expressions.',
      bgColor: 'from-purple-500/20 to-pink-500/20',
      iconBg: 'bg-gradient-to-br from-purple-500 to-pink-500',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Rental & Event Solutions',
      description: 'Temporary setups for concerts, conferences, or weddings. Separate from fixed installations with quick deployment and retrieval systems.',
      bgColor: 'from-orange-500/20 to-red-500/20',
      iconBg: 'bg-gradient-to-br from-orange-500 to-red-500',
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'COB (Chip-on-Board) Technology',
      description: 'For high-end boardrooms and cinemas. The next evolution of Indoor LED - more durable, better contrast, anti-collision protection.',
      bgColor: 'from-emerald-500/20 to-teal-500/20',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-500',
    },
  ];

  const services = [
    {
      icon: <Wrench className="w-6 h-6" />,
      title: 'AMC & Maintenance',
      description: 'Annual Maintenance Contracts with pixel repair and 24/7 support. Huge selling point in dusty/hot climates with comprehensive preventive care.',
      bgColor: 'from-indigo-500/20 to-purple-500/20',
      iconBg: 'bg-gradient-to-br from-indigo-500 to-purple-500',
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'Color Calibration',
      description: 'Specialized service to ensure older screens look new and uniform using tools like NovaStar calibration. Maintain perfect color consistency.',
      bgColor: 'from-pink-500/20 to-rose-500/20',
      iconBg: 'bg-gradient-to-br from-pink-500 to-rose-500',
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: 'Financing & Leasing',
      description: 'Screens as a Service (OpEx vs. CapEx) for businesses that don\'t want huge upfront costs. Flexible payment plans and leasing options.',
      bgColor: 'from-amber-500/20 to-yellow-500/20',
      iconBg: 'bg-gradient-to-br from-amber-500 to-yellow-500',
    },
  ];

  return (
    <div className="min-h-screen pt-28 pb-16">
      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 mb-6 shadow-lg">
            <Layers className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-black mb-6">
            Advanced <span className="text-[#1e3a8a]">Hardware</span> Solutions
          </h1>
          <p className="text-lg md:text-xl text-gray-900 max-w-3xl mx-auto">
            Cutting-edge LED technologies and comprehensive lifecycle support that go beyond standard installations. 
            From transparent displays to flexible screens and complete service packages.
          </p>
        </motion.div>
      </section>

      {/* Advanced Hardware Technologies */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-8 text-center">
          Next-Generation Hardware
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {hardware.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`relative border-0 h-full group cursor-pointer hover:shadow-2xl transition-all duration-500 overflow-hidden bg-gradient-to-br ${item.bgColor} backdrop-blur-xl hover:-translate-y-2`}
                data-testid={`hardware-card-${item.title.toLowerCase().replace(/[\\s&()]/g, '-')}`}
              >
                {/* Glassmorphism Background */}
                <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
                
                <CardHeader className="relative z-10">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${item.iconBg} shadow-lg`}
                  >
                    <div className="text-white">
                      {item.icon}
                    </div>
                  </div>
                  <CardTitle className="text-black font-display text-xl mb-3 group-hover:text-[#1e3a8a] transition-colors">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-gray-800 font-medium leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardHeader>
                
                {/* Border Glow Effect */}
                <div className="absolute inset-0 border-2 border-white/30 rounded-xl group-hover:border-white/50 transition-all duration-500 pointer-events-none" />
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Service & Lifecycle Support */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-4 text-center">
          Service & Lifecycle Support
        </h2>
        <p className="text-lg text-gray-900 max-w-2xl mx-auto mb-12 text-center">
          Clients often worry about what happens after the screen is installed. 
          We provide comprehensive support throughout the entire lifecycle.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`relative border-0 h-full group cursor-pointer hover:shadow-2xl transition-all duration-500 overflow-hidden bg-gradient-to-br ${item.bgColor} backdrop-blur-xl hover:-translate-y-2`}
                data-testid={`service-card-${item.title.toLowerCase().replace(/[\\s&]/g, '-')}`}
              >
                {/* Glassmorphism Background */}
                <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
                
                <CardHeader className="relative z-10">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${item.iconBg} shadow-lg`}
                  >
                    <div className="text-white">
                      {item.icon}
                    </div>
                  </div>
                  <CardTitle className="text-black font-display text-xl mb-3 group-hover:text-[#1e3a8a] transition-colors">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-gray-800 font-medium leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardHeader>
                
                {/* Border Glow Effect */}
                <div className="absolute inset-0 border-2 border-white/30 rounded-xl group-hover:border-white/50 transition-all duration-500 pointer-events-none" />
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
