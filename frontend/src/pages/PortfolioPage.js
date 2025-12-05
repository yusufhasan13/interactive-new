import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Badge } from '../components/ui/badge';

export default function PortfolioPage() {
  const projects = [
    {
      title: 'Danube Properties',
      client: 'Danube',
      description: 'Integrated outdoor LED hoardings and interactive sales center screens',
      image: 'https://images.unsplash.com/photo-1761489898335-28d860039000?auto=format&q=85',
      tags: ['Outdoor LED', 'Interactive'],
    },
    {
      title: 'Louis Vuitton Flagship',
      client: 'Rivoli',
      description: 'Precision indoor LED integration for high-end retail ambiance',
      image: 'https://images.unsplash.com/photo-1676914333302-53615f404416?auto=format&q=85',
      tags: ['Indoor LED', 'Luxury Retail'],
    },
    {
      title: 'Mashreq Bank Digital Branches',
      client: 'Mashreq Bank',
      description: 'Secure, branded ATM kiosks and digital branch signage',
      image: 'https://images.unsplash.com/photo-1762417419967-d5ccd2ebe463?auto=format&q=85',
      tags: ['Wayfinding', 'Banking'],
    },
    {
      title: 'Nike Experience Center',
      client: 'Nike',
      description: 'Interactive displays and LED installations for immersive brand experience',
      image: 'https://images.unsplash.com/photo-1731855316021-a5cce132aa09?auto=format&q=85',
      tags: ['Indoor LED', 'Interactive'],
    },
    {
      title: 'Radisson Blu Hotel',
      client: 'Radisson Blu',
      description: 'Digital signage and wayfinding systems for hospitality excellence',
      image: 'https://images.unsplash.com/photo-1684484511738-5badb40b2349?auto=format&q=85',
      tags: ['Wayfinding', 'Hospitality'],
    },
    {
      title: 'Outdoor LED Billboard Network',
      client: 'Multiple Clients',
      description: 'Large-scale outdoor LED displays across UAE highways',
      image: 'https://images.unsplash.com/photo-1762417420551-2fec32ed3595?auto=format&q=85',
      tags: ['Outdoor LED', 'Infrastructure'],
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
            A Legacy of <span className="text-[#00F0FF]">Landmarks</span>
          </h1>
          <p className="text-lg md:text-xl text-[#E0E0E0] max-w-3xl mx-auto">
            From the intimate luxury of a Rado boutique to the massive scale of the Dubai Camel Racing Club, our work defines the visual landscape of the region.
          </p>
        </motion.div>
      </section>

      {/* Masonry Grid */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="break-inside-avoid"
              data-testid={`portfolio-item-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="glass-panel rounded-xl overflow-hidden glass-hover group cursor-pointer">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <ExternalLink className="w-5 h-5 text-white mb-2" />
                      <p className="text-xs text-[#E0E0E0]">View Details</p>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-display font-semibold text-white">{project.title}</h3>
                  </div>
                  <p className="text-sm text-[#00F0FF] mb-2">{project.client}</p>
                  <p className="text-sm text-[#E0E0E0] mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        className="bg-[rgba(0,240,255,0.1)] text-[#00F0FF] border-[#00F0FF] text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}