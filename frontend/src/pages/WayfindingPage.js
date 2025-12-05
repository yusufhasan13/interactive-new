import React from 'react';
import { motion } from 'framer-motion';
import { Signpost, MapPin, Building, Locate } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Link } from 'react-router-dom';

export default function WayfindingPage() {
  const products = [
    {
      icon: <Building className="w-6 h-6" />,
      title: 'Pylons & Monoliths',
      description: 'Iconic landmarks for retail parks and HQs',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Internal Wayfinding',
      description: 'ADA-compliant directional systems for hospitals and malls',
    },
    {
      icon: <Locate className="w-6 h-6" />,
      title: 'Digital Kiosks',
      description: 'Interactive touch-points for maps and directories',
    },
    {
      icon: <Signpost className="w-6 h-6" />,
      title: 'ATM Surrounds',
      description: 'Secure, branded enclosures for banking terminals',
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
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[rgba(0,255,148,0.15)] mb-6">
            <Signpost className="w-10 h-10 text-[#00FF94]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Navigating the <span className="text-[#00FF94]">Built Environment</span>
          </h1>
          <p className="text-lg md:text-xl text-[#E0E0E0] max-w-3xl mx-auto">
            Signage is the silent language of architecture. MIM's "Discover-Define-Design-Deliver" methodology ensures that every totem, pylon, and directional sign is not just an object, but a strategic node in the user journey.
          </p>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-panel rounded-2xl overflow-hidden"
        >
          <img
            src="https://images.pexels.com/photos/7317346/pexels-photo-7317346.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Wayfinding Signage"
            className="w-full h-[500px] object-cover"
          />
        </motion.div>
      </section>

      {/* Product Suite */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8 text-center">
          Product Suite
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-panel border-[var(--glass-border)] h-full glass-hover">
                <CardHeader className="text-center">
                  <div className="w-14 h-14 rounded-xl bg-[rgba(0,255,148,0.15)] flex items-center justify-center mx-auto mb-4 text-[#00FF94]">
                    {product.icon}
                  </div>
                  <CardTitle className="text-white font-display text-lg">{product.title}</CardTitle>
                  <CardDescription className="text-[#E0E0E0] text-sm">{product.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Methodology */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <Card className="glass-panel border-[var(--glass-border)]">
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl font-display text-white mb-4 text-center">
              Our Methodology: Discover → Define → Design → Deliver
            </CardTitle>
            <CardDescription className="text-[#E0E0E0] text-base text-center max-w-3xl mx-auto">
              Every project begins with research and analysis, followed by strategic definition of target audience and user journey. We then explore conceptual visual expressions and deliver a comprehensive roll-out with post-installation evaluation.
            </CardDescription>
          </CardHeader>
        </Card>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Create Strategic Wayfinding for Your Space
          </h2>
          <p className="text-[#E0E0E0] mb-6">Let's design a navigation system that enhances the user experience.</p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-[#00FF94] hover:bg-[#00E686] text-[#050A14] font-semibold"
              data-testid="wayfinding-cta-button"
            >
              Start a Project
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}