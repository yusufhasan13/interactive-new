import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Users, Award, Target } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function AboutPage() {
  const values = [
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Precision Engineering',
      description: 'ISO-certified fabrication with quality assurance at every step',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Innovation First',
      description: 'Leading the industry with AI, VR, and next-gen LED technology',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Client Partnership',
      description: 'Collaborative approach from concept to commissioning',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Sustainability',
      description: 'US Green Building Council member committed to eco-friendly solutions',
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            About <span className="text-[#00F0FF]">My Inbox Media</span>
          </h1>
          <p className="text-lg md:text-xl text-[#E0E0E0] max-w-3xl mx-auto">
            The Middle East's premier architectural technology firm, bridging heavy steel fabrication with next-generation LED and AI experiences.
          </p>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-panel rounded-2xl overflow-hidden"
        >
          <img
            src="https://images.pexels.com/photos/2480481/pexels-photo-2480481.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="My Inbox Media Facility"
            className="w-full h-[500px] object-cover"
          />
        </motion.div>
      </section>

      {/* Story */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="glass-panel rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 text-center">
            Our Story
          </h2>
          <div className="space-y-4 text-[#E0E0E0] max-w-3xl mx-auto">
            <p>
              My Inbox Media is not merely a vendor; we are an integrated architectural technology firm. Headquartered in Dubai/Sharjah, we operate a sprawling network across India, Canada, USA, KSA, Egypt, Australia, and Qatar.
            </p>
            <p>
              Our core operational asset is the fabrication workshop in Sharjah, strategically positioned for logistical efficiency and quality assurance. This facility is ISO 9001:2015 (Quality), ISO 14001:2015 (Environment), and OHSAS 18001:2007 (Health & Safety) certified.
            </p>
            <p>
              We specialize in the complete vertical stack—from steel fabrication to LED assembly to AI-powered interactive experiences. This "Concept to Commissioning" capability is our strongest differentiator in the MENA market.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8 text-center">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-panel border-[var(--glass-border)] h-full glass-hover">
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-[rgba(0,240,255,0.15)] flex items-center justify-center mb-4 text-[#00F0FF]">
                    {value.icon}
                  </div>
                  <CardTitle className="text-white font-display text-xl">{value.title}</CardTitle>
                  <CardDescription className="text-[#E0E0E0]">{value.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Global Presence */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-8 md:p-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[rgba(0,240,255,0.15)] mb-4">
            <Globe className="w-8 h-8 text-[#00F0FF]" />
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Global Footprint
          </h2>
          <p className="text-[#E0E0E0] mb-6 max-w-2xl mx-auto">
            With operations spanning eight countries, we deliver architectural technology solutions at scale.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['UAE', 'India', 'Canada', 'USA', 'KSA', 'Egypt', 'Australia', 'Qatar'].map((country) => (
              <Badge
                key={country}
                className="bg-[rgba(0,240,255,0.15)] text-[#00F0FF] border-[#00F0FF] px-4 py-2"
              >
                {country}
              </Badge>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}