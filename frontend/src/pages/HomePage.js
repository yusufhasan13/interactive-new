import React, { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Cylinder, MeshTransmissionMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Cpu, Building2, Sparkles, Eye, Factory, Signpost, ShieldCheck, Leaf } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

// 3D Pylon Components
function WirePylon() {
  return (
    <Cylinder args={[0.6, 0.9, 3.2, 14, 1, true]} position={[0, 0, 0]}>
      <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.6} />
    </Cylinder>
  );
}

function EmissivePylon() {
  return (
    <Cylinder args={[0.7, 1, 3.2, 64]} position={[0, 0, 0]}>
      <meshStandardMaterial
        color="#0A0F18"
        emissive="#00F0FF"
        emissiveIntensity={1.6}
        metalness={0.8}
        roughness={0.2}
      />
    </Cylinder>
  );
}

export default function HomePage() {
  const services = [
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'Indoor LED',
      description: 'Zero-bezel immersion with P1.5-P2.5 pixel pitch',
      path: '/indoor-led',
      color: '#00F0FF',
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'Outdoor LED',
      description: 'Built for desert sun, IP65-rated durability',
      path: '/outdoor-led',
      color: '#FF6B00',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Interactive AI',
      description: 'Generative AI experiences that engage',
      path: '/interactive',
      color: '#00FF94',
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'VR & Immersive',
      description: 'Step inside the pixel with VR environments',
      path: '/vr',
      color: '#00F0FF',
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: 'Fabrication',
      description: 'ISO-certified manufacturing in Sharjah',
      path: '/fabrication',
      color: '#FF6B00',
    },
    {
      icon: <Signpost className="w-8 h-8" />,
      title: 'Wayfinding',
      description: 'Strategic navigation for built environments',
      path: '/wayfinding',
      color: '#00FF94',
    },
  ];

  const clients = ['Nike', 'Adidas', 'Danube Properties', 'Mashreq Bank', 'Radisson Blu', 'Rivoli', 'Rado'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        style={{
          background:
            'radial-gradient(1200px 600px at 20% 10%, rgba(0,240,255,0.08), transparent), linear-gradient(160deg, #050A14 0%, #0A1220 45%, #121212 100%)',
        }}
        data-testid="hero-section"
      >
        {/* 3D Background */}
        <div className="absolute inset-0 opacity-30">
          <div className="grid grid-cols-2 h-full">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }} data-testid="r3f-left">
              <Suspense fallback={null}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <WirePylon />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
              </Suspense>
            </Canvas>
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }} data-testid="r3f-right">
              <Suspense fallback={null}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={2} />
                <EmissivePylon />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={-1} />
              </Suspense>
            </Canvas>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1
              className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white mb-6 tracking-tight"
              data-testid="hero-title"
            >
              Constructing the Future.
              <br />
              <span className="text-[#00F0FF]">Illuminating the Now.</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#E0E0E0] max-w-3xl mx-auto mb-8">
              The Middle East's only ISO-certified partner bridging heavy steel fabrication with
              next-generation LED and AI experiences. From the heart of Sharjah to the skyline of Dubai.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-[#00F0FF] hover:bg-[#00D8E6] text-[#050A14] font-semibold shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all duration-200"
                  data-testid="hero-primary-cta-button"
                >
                  Book a Demo
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[#FF6B00] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white transition-all duration-200"
                  data-testid="hero-secondary-cta-button"
                >
                  View Portfolio
                </Button>
              </Link>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-3 justify-center items-center">
              <Badge className="bg-[rgba(0,240,255,0.15)] text-[#00F0FF] border-[#00F0FF] px-4 py-2">
                <ShieldCheck className="w-4 h-4 mr-2" />
                ISO 9001:2015 Certified
              </Badge>
              <Badge className="bg-[rgba(0,255,148,0.15)] text-[#00FF94] border-[#00FF94] px-4 py-2">
                <Leaf className="w-4 h-4 mr-2" />
                USGBC Member
              </Badge>
            </div>
          </motion.div>
        </div>

        {/* Location Ticker */}
        <div className="absolute bottom-8 inset-x-0">
          <div className="glass-panel py-3 px-6 max-w-fit mx-auto">
            <p className="text-xs text-[#E0E0E0] font-medium">
              Global Presence: <span className="text-white">UAE • India • Canada • USA • KSA • Egypt • Australia • Qatar</span>
            </p>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-16 md:py-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="glass-panel rounded-2xl p-8 glass-hover">
            <div className="w-12 h-12 rounded-lg bg-[rgba(0,240,255,0.15)] flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6 text-[#00F0FF]" />
            </div>
            <h3 className="text-xl font-display font-semibold text-white mb-2">Precision Engineering</h3>
            <p className="text-[#E0E0E0]">ISO 9001:2015 certified fabrication with quality assurance at every step.</p>
          </div>
          <div className="glass-panel rounded-2xl p-8 glass-hover">
            <div className="w-12 h-12 rounded-lg bg-[rgba(0,240,255,0.15)] flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-[#00F0FF]" />
            </div>
            <h3 className="text-xl font-display font-semibold text-white mb-2">Immersive Tech</h3>
            <p className="text-[#E0E0E0]">Micro-LEDs, VR environments, and Generative AI experiences.</p>
          </div>
          <div className="glass-panel rounded-2xl p-8 glass-hover">
            <div className="w-12 h-12 rounded-lg bg-[rgba(0,255,148,0.15)] flex items-center justify-center mb-4">
              <Leaf className="w-6 h-6 text-[#00FF94]" />
            </div>
            <h3 className="text-xl font-display font-semibold text-white mb-2">Green Commitment</h3>
            <p className="text-[#E0E0E0]">US Green Building Council Member with eco-friendly solutions.</p>
          </div>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Comprehensive Solutions
          </h2>
          <p className="text-lg text-[#E0E0E0] max-w-2xl mx-auto">
            From concept to commissioning, we deliver architectural technology at scale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.path}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Link to={service.path}>
                <Card
                  className="glass-panel glass-hover border-[var(--glass-border)] h-full group"
                  data-testid={`service-card-${service.title.toLowerCase().replace(' ', '-')}`}
                >
                  <CardHeader>
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110"
                      style={{ backgroundColor: `${service.color}20`, color: service.color }}
                    >
                      {service.icon}
                    </div>
                    <CardTitle className="text-white font-display">{service.title}</CardTitle>
                    <CardDescription className="text-[#E0E0E0]">{service.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Clients */}
      <section className="py-16 md:py-24 glass-panel">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
              Trusted by Leading Brands
            </h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-6">
            {clients.map((client) => (
              <div
                key={client}
                className="px-6 py-3 glass-panel rounded-lg glass-hover"
                data-testid={`client-${client.toLowerCase().replace(' ', '-')}`}
              >
                <span className="text-[#E0E0E0] font-medium">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}