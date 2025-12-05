import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, ZoomIn, Check } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { Link } from 'react-router-dom';

export default function IndoorLEDPage() {
  const [zoomLevel, setZoomLevel] = useState(1);

  const specifications = [
    { feature: 'Pixel Pitch', spec: 'P1.5 / P1.667 / P1.875 / P2.5', impact: 'Crystal-clear text and 4K video support' },
    { feature: 'Cabinet Size', spec: '480mm x 480mm', impact: 'Modular sizing for any wall dimension' },
    { feature: 'Refresh Rate', spec: '3840Hz+', impact: 'Flicker-free performance for cameras/broadcast' },
    { feature: 'Maintenance', spec: 'Front-Access Magnetic Modules', impact: 'Rapid servicing without dismantling' },
  ];

  const applications = [
    { title: 'Corporate', description: 'Command centers and boardrooms (replacing projectors)' },
    { title: 'Retail', description: 'Luxury window displays (Rivoli, Rado)' },
    { title: 'Creative', description: 'Curved columns and interior wrapping' },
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
            <Cpu className="w-10 h-10 text-[#1e3a8a]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-black mb-6">
            Step Inside the <span className="text-[#1e3a8a]">Pixel.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-900 max-w-3xl mx-auto">
            In the boardroom or the luxury boutique, clarity is non-negotiable. Our indoor visual surfaces dissolve the line between physical walls and digital canvas.
          </p>
        </motion.div>

        {/* Pixel Peep Demo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-panel rounded-2xl overflow-hidden"
        >
          <div className="relative group">
            <img
              src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2070&auto=format&fit=crop"
              alt="High Resolution LED Screen Content"
              className="w-full h-[500px] object-cover group-hover:scale-110 transition-transform duration-1000"
              style={{ transform: `scale(${zoomLevel})`, transition: zoomLevel > 1 ? 'transform 0.3s ease-out' : 'transform 1s ease-out' }}
            />
            <div className="absolute top-4 right-4">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    size="sm"
                    className="bg-[rgba(0,240,255,0.9)] hover:bg-[#00F0FF] text-[#050A14]"
                    data-testid="pixel-peep-activator"
                  >
                    <ZoomIn className="w-4 h-4 mr-2" />
                    Pixel Peep
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="glass-panel border-[var(--glass-border)] w-64">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Magnification Control</h4>
                    <p className="text-sm text-gray-900">Zoom: {zoomLevel.toFixed(1)}x</p>
                    <input
                      type="range"
                      min="1"
                      max="4"
                      step="0.1"
                      value={zoomLevel}
                      onChange={(e) => setZoomLevel(parseFloat(e.target.value))}
                      className="w-full"
                    />
                    <p className="text-xs text-gray-900">
                      At P1.5 pitch, individual pixels are visible at this zoom level, showcasing the retina-grade fidelity.
                    </p>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Specifications */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-8 text-center">
          Technical Specifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {specifications.map((spec, index) => (
            <motion.div
              key={spec.feature}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-panel border-[var(--glass-border)] h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-black text-lg">{spec.feature}</CardTitle>
                    <Badge className="bg-blue-100 text-[#1e3a8a] border-[#00F0FF]">
                      {spec.spec}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-900">{spec.impact}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Applications */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-8 text-center">
          Applications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {applications.map((app, index) => (
            <motion.div
              key={app.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-2xl p-6 glass-hover"
            >
              <div className="flex items-center mb-3">
                <Check className="w-5 h-5 text-[#1e3a8a] mr-2" />
                <h3 className="text-xl font-display font-semibold text-black">{app.title}</h3>
              </div>
              <p className="text-gray-900">{app.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-black mb-4">
            Ready to Experience Retina-Grade Clarity?
          </h2>
          <p className="text-gray-900 mb-6">Book a demo to see our P1.5 displays in action.</p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-[#00F0FF] hover:bg-[#00D8E6] text-[#050A14] font-semibold"
              data-testid="indoor-led-cta-button"
            >
              Schedule a Demo
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}