import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Sun, CloudRain, Wind, Check } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Slider } from '../components/ui/slider';
import { Link } from 'react-router-dom';

export default function OutdoorLEDPage() {
  const [weather, setWeather] = useState({ sandstorm: false, rain: false, sun: 50 });

  const features = [
    { title: 'IP65 Rating', description: 'Complete dust and water resistance' },
    { title: '6000+ Nits', description: 'Visible under direct sunlight' },
    { title: 'Wind-Load Stable', description: 'Engineered steel structure integration' },
    { title: '90% Transparency', description: 'Mesh screens for glass facades' },
  ];

  return (
    <div className="min-h-screen pt-28 pb-16">
      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-orange-100 mb-6">
            <Building2 className="w-10 h-10 text-[#991b1b]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-black mb-6">
            Built for the <span className="text-[#991b1b]">Desert Sun</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-900 max-w-3xl mx-auto">
            Outdoor signage in the GCC faces the world's harshest testing ground. MIM Outdoor Solutions combine IP65-rated durability with high-brightness diodes.
          </p>
        </motion.div>

        {/* Weather Simulator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-panel rounded-2xl overflow-hidden">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&q=85"
              alt="Building with Front-Facing Outdoor LED Display"
              className="w-full h-[500px] object-cover"
              style={{
                filter: `brightness(${weather.sun}%) ${weather.rain ? 'blur(1px)' : ''} ${weather.sandstorm ? 'sepia(30%)' : ''}`,
                transition: 'filter 0.3s ease-out',
              }}
            />
            {weather.rain && (
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGxpbmUgeDE9IjAiIHkxPSIwIiB4Mj0iMiIgeTI9IjIwIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjAuNSIgb3BhY2l0eT0iMC4zIi8+PC9zdmc+')] opacity-70" />
            )}
            <div className="absolute top-4 right-4 glass-panel p-4 rounded-xl space-y-4">
              <h4 className="font-bold text-white mb-3" data-testid="weather-simulator-title">Weather Simulator</h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-white" />
                  <span className="text-sm font-bold text-white">Sandstorm</span>
                </div>
                <Switch
                  checked={weather.sandstorm}
                  onCheckedChange={(checked) => setWeather({ ...weather, sandstorm: checked })}
                  data-testid="weather-simulator-toggle-sandstorm"
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CloudRain className="w-4 h-4 text-white" />
                  <span className="text-sm font-bold text-white">Rain</span>
                </div>
                <Switch
                  checked={weather.rain}
                  onCheckedChange={(checked) => setWeather({ ...weather, rain: checked })}
                  data-testid="weather-simulator-toggle-rain"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-white" />
                  <span className="text-sm font-bold text-white">Sun Intensity</span>
                </div>
                <Slider
                  value={[weather.sun]}
                  onValueChange={([value]) => setWeather({ ...weather, sun: value })}
                  min={30}
                  max={150}
                  step={10}
                  className="w-full"
                  data-testid="weather-simulator-slider-sun"
                />
                <p className="text-xs font-bold text-white">{weather.sun}% brightness</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-8 text-center">
          Built to Last
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-2xl p-6 text-center glass-hover">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6 text-[#991b1b]" />
              </div>
              <h3 className="text-lg font-display font-semibold text-black mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-900">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MIM Advantage */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <Card className="glass-panel border-[var(--glass-border)]">
          <CardHeader>
            <Badge className="bg-orange-100 text-[#991b1b] border-[#FF6B00] w-fit mb-4">
              The MIM Advantage
            </Badge>
            <CardTitle className="text-2xl md:text-3xl font-display text-black mb-4">
              Structure & Screen
            </CardTitle>
            <CardDescription className="text-gray-900 text-base">
              Unlike pure screen suppliers, we fabricate the steel skeleton that holds the screen. From massive highway pylons to building facade cladding, our Sharjah plant engineers the complete asset, ensuring wind-load stability and seamless architectural integration.
            </CardDescription>
          </CardHeader>
        </Card>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-black mb-4">
            Need a Solution that Withstands the Elements?
          </h2>
          <p className="text-gray-900 mb-6">Let's discuss your outdoor LED requirements.</p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-[#FF6B00] hover:bg-[#E55F00] text-black font-semibold"
              data-testid="outdoor-led-cta-button">
              Request a Quote
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}