import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Paintbrush, Home } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Link } from 'react-router-dom';

export default function VRPage() {
  const capabilities = [
    {
      icon: <Paintbrush className="w-6 h-6" />,
      title: 'VR Draw',
      description: 'A performance art activation where users paint in 3D space while the audience watches the artwork evolve in real-time on a massive LED backdrop.',
    },
    {
      icon: <Home className="w-6 h-6" />,
      title: 'Architectural Walkthroughs',
      description: 'High-fidelity "Digital Twins" of master plans ideal for off-plan property sales.',
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: '360 Video Tours',
      description: 'Immersive documentation of existing assets for tourism and real estate.',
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
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-blue-100 mb-6">
            <Eye className="w-10 h-10 text-[#1e3a8a]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-black mb-6">
            Step Inside the <span className="text-[#1e3a8a]">Pixel.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-900 max-w-3xl mx-auto">
            Virtual Reality is the ultimate empathy engine. MIM's VR division creates immersive walkthroughs for real estate developers and tourism boards, allowing clients to "visit" the future before a single brick is laid.
          </p>
        </motion.div>

        {/* 360 Demo Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-panel rounded-2xl overflow-hidden relative"
        >
          <div className="relative h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2070&auto=format&fit=crop"
              alt="Step Inside the Pixel - VR Experience"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <div className="text-center glass-panel p-6 rounded-xl">
                <Eye className="w-12 h-12 text-white mx-auto mb-4" />
                <p className="text-white font-bold text-xl tracking-wide drop-shadow-lg">360° VR Experience</p>
                <p className="text-sm text-white/90 mt-2 drop-shadow-md">Interactive demo available on request</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Capabilities */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-8 text-center">
          VR Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-panel border-[var(--glass-border)] h-full glass-hover">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4 text-[#1e3a8a]">
                    {cap.icon}
                  </div>
                  <CardTitle className="text-black font-display text-xl">{cap.title}</CardTitle>
                  <CardDescription className="text-gray-900">{cap.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-black mb-4">
            Explore the Possibilities of VR
          </h2>
          <p className="text-gray-900 mb-6">Let's create an immersive experience for your project.</p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-[#00F0FF] hover:bg-[#00D8E6] text-[#050A14] font-semibold"
              data-testid="vr-cta-button"
            >
              Request a Demo
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}