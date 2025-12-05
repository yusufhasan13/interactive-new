import React, { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Cylinder } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Cpu, Building2, Sparkles, Eye, Factory, Signpost, ShieldCheck, Leaf, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

// 3D Pylon Components
function WirePylon() {
  return (
    <Cylinder args={[0.6, 0.9, 3.2, 14, 1, true]} position={[0, 0, 0]}>
      <meshBasicMaterial color="#2563eb" wireframe transparent opacity={0.7} />
    </Cylinder>
  );
}

function EmissivePylon() {
  return (
    <Cylinder args={[0.7, 1, 3.2, 64]} position={[0, 0, 0]}>
      <meshStandardMaterial
        color="#ffffff"
        emissive="#dc2626"
        emissiveIntensity={1.2}
        metalness={0.9}
        roughness={0.1}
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
      color: '#2563eb',
      variant: 'blue',
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'Outdoor LED',
      description: 'Built for desert sun, IP65-rated durability',
      path: '/outdoor-led',
      color: '#dc2626',
      variant: 'red',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Interactive AI',
      description: 'Generative AI experiences that engage',
      path: '/interactive',
      color: '#2563eb',
      variant: 'blue',
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'VR & Immersive',
      description: 'Step inside the pixel with VR environments',
      path: '/vr',
      color: '#dc2626',
      variant: 'red',
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: 'Fabrication',
      description: 'ISO-certified manufacturing in Sharjah',
      path: '/fabrication',
      color: '#2563eb',
      variant: 'blue',
    },
    {
      icon: <Signpost className="w-8 h-8" />,
      title: 'Wayfinding',
      description: 'Strategic navigation for built environments',
      path: '/wayfinding',
      color: '#dc2626',
      variant: 'red',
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
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        data-testid="hero-section"
      >
        {/* 3D Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-2 h-full">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }} data-testid="r3f-left">
              <Suspense fallback={null}>
                <ambientLight intensity={0.8} />
                <pointLight position={[10, 10, 10]} intensity={1.5} />
                <WirePylon />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
              </Suspense>
            </Canvas>
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }} data-testid="r3f-right">
              <Suspense fallback={null}>
                <ambientLight intensity={0.8} />
                <pointLight position={[10, 10, 10]} intensity={2.5} />
                <EmissivePylon />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={-1} />
              </Suspense>
            </Canvas>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
              className="inline-flex items-center gap-2 px-6 py-3 mb-6 outline-box"
              style={{ borderRadius: '9999px' }}
            >
              <Globe className="w-5 h-5 text-[#2563eb]" />
              <span className="text-sm font-semibold text-gray-700">16 Years of Global Excellence</span>
            </motion.div>

            <h1
              className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-gray-900 mb-6 tracking-tight"
              data-testid="hero-title"
            >
              Constructing the Future.
              <br />
              <span className="gradient-text">Illuminating the Now.</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              <strong className="text-gray-900">MiM Global Trading</strong>, a subsidiary of My Inbox Media, 
              is the Middle East's only ISO-certified partner bridging heavy steel fabrication with 
              next-generation LED and AI experiences. Operating across 8 countries for 16 years.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] hover:from-[#1d4ed8] hover:to-[#2563eb] hover:shadow-2xl text-white font-semibold shadow-xl transition-all duration-300 hover:scale-105 glow-blue"
                  data-testid="hero-primary-cta-button"
                >
                  Book a Demo
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#dc2626] to-[#ef4444] hover:from-[#b91c1c] hover:to-[#dc2626] hover:shadow-2xl text-white font-semibold shadow-xl transition-all duration-300 hover:scale-105 glow-red"
                  data-testid="hero-secondary-cta-button"
                >
                  View Portfolio
                </Button>
              </Link>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-3 justify-center items-center mb-8">
              <Badge className="bg-blue-50 text-[#2563eb] border-2 border-[#2563eb] px-4 py-2 shadow-md hover:shadow-xl transition-all duration-300">
                <ShieldCheck className="w-4 h-4 mr-2" />
                ISO 9001:2015 Certified
              </Badge>
              <Badge className="bg-red-50 text-[#dc2626] border-2 border-[#dc2626] px-4 py-2 shadow-md hover:shadow-xl transition-all duration-300">
                <Leaf className="w-4 h-4 mr-2" />
                USGBC Member
              </Badge>
            </div>

            {/* Country Flags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="outline-box max-w-fit mx-auto"
            >
              <div className="flex flex-wrap gap-4 justify-center items-center">
                {countries.map((country, index) => (
                  <motion.div
                    key={country.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                    className="flex flex-col items-center gap-1 group cursor-pointer"
                  >
                    <span className="text-2xl transform group-hover:scale-125 transition-transform duration-300">
                      {country.flag}
                    </span>
                    <span className="text-xs text-gray-600 font-medium">{country.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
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
              <ShieldCheck className="w-8 h-8 text-[#2563eb]" />
            </div>
            <h3 className="text-xl font-display font-bold text-gray-900 mb-3">Precision Engineering</h3>
            <p className="text-gray-600 leading-relaxed">ISO 9001:2015 certified fabrication with quality assurance at every step.</p>
          </div>
          <div className="outline-box float-delay-2 hover:shadow-2xl transition-all duration-400">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-[#dc2626]" />
            </div>
            <h3 className="text-xl font-display font-bold text-gray-900 mb-3">Immersive Tech</h3>
            <p className="text-gray-600 leading-relaxed">Micro-LEDs, VR environments, and Generative AI experiences.</p>
          </div>
          <div className="outline-box float-delay-3 hover:shadow-2xl transition-all duration-400">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-red-100 flex items-center justify-center mb-4">
              <Leaf className="w-8 h-8 text-[#2563eb]" />
            </div>
            <h3 className="text-xl font-display font-bold text-gray-900 mb-3">Green Commitment</h3>
            <p className="text-gray-600 leading-relaxed">US Green Building Council Member with eco-friendly solutions.</p>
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
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Comprehensive Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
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
              <Link to={service.path}>
                <Card
                  className={`card-${service.variant} border-0 h-full group cursor-pointer hover:shadow-2xl transition-all duration-400 bg-white`}
                  data-testid={`service-card-${service.title.toLowerCase().replace(' ', '-')}`}
                >
                  <CardHeader>
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                      style={{ 
                        background: service.variant === 'blue' 
                          ? 'linear-gradient(135deg, #dbeafe, #bfdbfe)' 
                          : 'linear-gradient(135deg, #fee2e2, #fecaca)',
                        color: service.color 
                      }}
                    >
                      {service.icon}
                    </div>
                    <CardTitle className="text-gray-900 font-display text-xl mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-gray-600">{service.description}</CardDescription>
                  </CardHeader>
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
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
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
                <span className="text-gray-700 font-semibold">{client}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
