import React from 'react';
import { motion } from 'framer-motion';
import { Factory, ShieldCheck, Leaf } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Link } from 'react-router-dom';

export default function FabricationPage() {
  const services = [
    'Steel & Artmetal Fabrication',
    'CNC & Laser Precision',
    'Paint & Finishing',
    'LED Assembly & Repair',
    'Carpentry & Woodwork',
    'Welding & Cutting Services',
  ];

  const certifications = [
    { name: 'ISO 9001:2015', desc: 'Quality Management' },
    { name: 'ISO 14001:2015', desc: 'Environmental Management' },
    { name: 'OHSAS 18001:2007', desc: 'Occupational Health & Safety' },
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
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[rgba(255,107,0,0.15)] mb-6">
            <Factory className="w-10 h-10 text-[#FF6B00]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            The Forge of <span className="text-[#FF6B00]">Innovation</span>
          </h1>
          <p className="text-lg md:text-xl text-[#E0E0E0] max-w-3xl mx-auto">
            Great digital experiences rest on solid physical foundations. Our dedicated fabrication plant in Sharjah is the heartbeat of My Inbox Media. By localizing production, we drastically reduce carbon footprints and ensure ISO-standard precision.
          </p>
        </motion.div>

        {/* Industrial Video Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden"
          data-testid="fabrication-video-section"
        >
          <div className="relative h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1683470157197-ee1eb03d67cc?auto=format&q=85"
              alt="Fabrication Workshop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 glass-panel m-6 rounded-xl">
              <h3 className="text-2xl font-display font-bold text-white mb-2">
                Precision Engineering
              </h3>
              <p className="text-[#E0E0E0]">
                Heavy structural fabrication for pylons, gantries, and architectural installations.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8 text-center">
          The Factory Floor
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-xl p-6 glass-hover"
            >
              <div className="w-8 h-8 rounded-full bg-[rgba(255,107,0,0.15)] flex items-center justify-center mb-3">
                <Factory className="w-4 h-4 text-[#FF6B00]" />
              </div>
              <h3 className="text-lg font-semibold text-white">{service}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8 text-center">
          Certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-panel border-[var(--glass-border)] h-full text-center">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-[rgba(0,240,255,0.15)] flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="w-8 h-8 text-[#00F0FF]" />
                  </div>
                  <CardTitle className="text-white font-display text-xl">{cert.name}</CardTitle>
                  <CardDescription className="text-[#E0E0E0]">{cert.desc}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sustainability */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="glass-panel rounded-2xl p-8 md:p-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[rgba(0,255,148,0.15)] mb-4">
            <Leaf className="w-8 h-8 text-[#00FF94]" />
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            US Green Building Council Member
          </h2>
          <p className="text-[#E0E0E0] max-w-2xl mx-auto">
            Our local fabrication facility reduces carbon emissions from shipping while maintaining the highest quality standards. We specialize in eco-friendly and energy-efficient solutions.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Partner with ISO-Certified Excellence
          </h2>
          <p className="text-[#E0E0E0] mb-6">Discover how our fabrication capabilities can elevate your project.</p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-[#FF6B00] hover:bg-[#E55F00] text-white font-semibold"
              data-testid="fabrication-cta-button"
            >
              Learn More
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}