import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layers, Brain, Zap, Eye, Target, Lightbulb } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';

export default function AboutPage() {
  const trinity = [
    {
      icon: <Layers className="w-7 h-7" />,
      title: 'The Canvas',
      subtitle: 'Ultra-Fine Pitch LED Technology',
      description: 'State-of-the-art MicroLED and Chip-on-Board (COB) technologies delivering infinite blacks and hyper-vibrant colors. Our displays don\'t sit on the wall; they are the wall.',
      bgColor: 'from-blue-500/20 to-cyan-500/20',
      iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    },
    {
      icon: <Zap className="w-7 h-7" />,
      title: 'The Pulse',
      subtitle: 'Gamification DNA',
      description: 'Drawing from My Inbox Media\'s deep expertise, we embed gamification mechanics into physical environments. Turning passive viewers into active players through interaction.',
      bgColor: 'from-purple-500/20 to-pink-500/20',
      iconBg: 'bg-gradient-to-br from-purple-500 to-pink-500',
    },
    {
      icon: <Brain className="w-7 h-7" />,
      title: 'The Brain',
      subtitle: 'Adaptive AI',
      description: 'Our environments think. Using computer vision and environmental sensors, installations detect mood, crowd density, and context, dynamically shifting content in real-time.',
      bgColor: 'from-emerald-500/20 to-teal-500/20',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-500',
    },
  ];

  const applications = [
    {
      icon: <Target className="w-6 h-6" />,
      title: 'In Retail',
      description: 'Storefronts become portals where customers physically interact with digital catalogs, gamifying the path to purchase.',
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: 'In Corporate',
      description: 'Lobbies transform into data-driven art installations that visualize company performance in real-time, boosting morale through shared goals.',
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'In Entertainment',
      description: 'Stages react to the beat of the music and the roar of the crowd, creating a symbiotic loop of energy between performer and technology.',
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
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 mb-6 outline-box rounded-full"
          >
            <Eye className="w-5 h-5 text-[#1e3a8a]" />
            <span className="text-sm font-semibold text-black">The Architecture of Next-Generation Experiences</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-black mb-6 tracking-tight leading-tight">
            M!M Global Trading:<br />
            <span className="gradient-text">Where Vision Meets Technology</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-800 max-w-4xl mx-auto mb-8 leading-relaxed font-medium">
            We do not simply install screens; <strong className="text-black">we awaken spaces</strong>. We exist at the precise intersection where digital imagination collides with physical reality.
          </p>
        </motion.div>
      </section>

      {/* Mission Statement */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative border-0 overflow-hidden bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl p-8 md:p-12"
        >
          <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
          <div className="absolute inset-0 border-2 border-white/30 rounded-3xl pointer-events-none" />
          
          <div className="relative z-10 text-center">
            <p className="text-lg md:text-xl text-gray-800 leading-relaxed max-w-4xl mx-auto">
              Our mission is to <strong className="text-black">transform static environments into living, breathing ecosystems</strong> that react, engage, and inspire. Backed by the formidable legacy of <strong className="text-[#1e3a8a]">My Inbox Media®</strong>, we are the architects of a new "phygital" frontier—combining ultra-fine pitch LED technology with adaptive AI and behavioral gamification to create immersive worlds that look back at you.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Genesis Story */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-black mb-6 text-center">
            Our <span className="text-[#1e3a8a]">Genesis</span>
          </h2>
          <p className="text-center text-lg text-gray-800 mb-12 max-w-3xl mx-auto">
            The Legacy of My Inbox Media®
          </p>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative border-0 overflow-hidden bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl rounded-2xl p-6 md:p-8"
            >
              <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
              <div className="absolute inset-0 border-2 border-white/30 rounded-2xl pointer-events-none" />
              
              <div className="relative z-10">
                <p className="text-gray-800 leading-relaxed text-lg">
                  M!M Global Trading was not born in a hardware factory; it was born from a deep understanding of <strong className="text-black">human psychology and engagement</strong>. Our parent company, <strong className="text-[#1e3a8a]">My Inbox Media®</strong>, spent years dominating the landscape of digital marketing and gamification—mastering the art of the "click," the thrill of the reward, and the science of capturing attention in a distracted world.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative border-0 overflow-hidden bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-6 md:p-8"
            >
              <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
              <div className="absolute inset-0 border-2 border-white/30 rounded-2xl pointer-events-none" />
              
              <div className="relative z-10">
                <p className="text-gray-800 leading-relaxed text-lg mb-4">
                  However, as the digital landscape evolved, the visionaries at My Inbox Media realized a critical limitation: <strong className="text-black">the screen was always a barrier</strong>. It was a small rectangle in a user's hand, separate from their physical reality.
                </p>
                <p className="text-gray-800 leading-relaxed text-lg italic">
                  The question arose: What if the environment itself became the interface? What if the walls, floors, and ceilings could engage a user with the same dynamism as a gamified mobile app?
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative border-0 overflow-hidden bg-gradient-to-br from-emerald-500/20 to-teal-500/20 backdrop-blur-xl rounded-2xl p-6 md:p-8"
            >
              <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
              <div className="absolute inset-0 border-2 border-white/30 rounded-2xl pointer-events-none" />
              
              <div className="relative z-10">
                <p className="text-gray-800 leading-relaxed text-lg">
                  <strong className="text-black text-xl">M!M Global Trading was established to answer that question.</strong> We were founded to take the soft skills of high-level engagement marketing—gamification, data analysis, and content strategy—and hardwire them into the physical world through cutting-edge display technology. We are not just a hardware provider; <strong className="text-[#1e3a8a]">we are engagement experts who have built the ultimate canvas</strong>.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Trinity of Innovation */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-black mb-6 text-center">
            The <span className="text-[#1e3a8a]">Trinity</span> of Innovation
          </h2>
          <p className="text-center text-lg text-gray-800 mb-12 max-w-3xl mx-auto">
            What sets M!M Global Trading apart is our holistic approach. We offer a seamless fusion of three distinct disciplines.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trinity.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className={`relative border-0 h-full group cursor-pointer hover:shadow-2xl transition-all duration-500 overflow-hidden bg-gradient-to-br ${item.bgColor} backdrop-blur-xl hover:-translate-y-2`}
                >
                  <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
                  
                  <CardHeader className="relative z-10">
                    <div
                      className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${item.iconBg} shadow-lg`}
                    >
                      <div className="text-white">
                        {item.icon}
                      </div>
                    </div>
                    <CardTitle className="text-black font-display text-2xl mb-2 group-hover:text-[#1e3a8a] transition-colors">
                      {item.title}
                    </CardTitle>
                    <p className="text-[#1e3a8a] font-semibold text-sm mb-3">{item.subtitle}</p>
                    <CardDescription className="text-gray-800 font-medium leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <div className="absolute inset-0 border-2 border-white/30 rounded-xl group-hover:border-white/50 transition-all duration-500 pointer-events-none" />
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Bridging Physical and Digital */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-black mb-6 text-center">
            Bridging the <span className="text-[#1e3a8a]">Physical</span> and <span className="text-[#991b1b]">Digital</span> Worlds
          </h2>
          <p className="text-center text-lg text-gray-800 mb-12 max-w-3xl mx-auto">
            We are living in an era where the line between "online" and "offline" is vanishing. M!M Global Trading is the bridge over that divide.
          </p>

          <div className="relative border-0 overflow-hidden bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-xl rounded-3xl p-8 md:p-12 mb-12">
            <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
            <div className="absolute inset-0 border-2 border-white/30 rounded-3xl pointer-events-none" />
            
            <div className="relative z-10">
              <p className="text-gray-800 leading-relaxed text-lg mb-6 text-center max-w-3xl mx-auto">
                We believe that physical spaces—retail stores, corporate headquarters, airports, and public plazas—must work harder to earn the attention of the public. They must compete with the infinite entertainment available in our pockets. To win this battle for attention, <strong className="text-black">physical spaces must become "phygital."</strong>
              </p>
              <p className="text-center text-xl font-bold text-black" style={{ textShadow: '0 0 20px rgba(30, 58, 138, 0.4), 0 0 40px rgba(30, 58, 138, 0.2)' }}>
                By combining LED, Gamification and AI, we turn cold architecture into warm and responsive digital skin.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {applications.map((app, index) => (
              <motion.div
                key={app.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative border-0 overflow-hidden bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-xl rounded-2xl p-6"
              >
                <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
                <div className="absolute inset-0 border-2 border-white/30 rounded-2xl pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-4 shadow-lg">
                    <div className="text-white">{app.icon}</div>
                  </div>
                  <h3 className="text-black font-display text-xl mb-2 font-bold">{app.title}</h3>
                  <p className="text-gray-800 leading-relaxed">{app.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Philosophy */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative border-0 overflow-hidden bg-gradient-to-br from-amber-500/20 to-yellow-500/20 backdrop-blur-xl rounded-3xl p-8 md:p-12"
        >
          <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
          <div className="absolute inset-0 border-2 border-white/30 rounded-3xl pointer-events-none" />
          
          <div className="relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-black mb-6">
              Our Philosophy: <span className="text-[#1e3a8a]">Experience is Everything</span>
            </h2>
            <p className="text-lg text-gray-800 leading-relaxed max-w-3xl mx-auto mb-6">
              At M!M Global Trading, we reject the mundane. <strong className="text-black">We believe that technology should look like magic.</strong>
            </p>
            <p className="text-lg text-gray-800 leading-relaxed max-w-3xl mx-auto mb-6">
              Our team is composed of creative technologists, hardware engineers, and marketing strategists who work in unison. Because of our background with My Inbox Media, we approach every project with a "content-first" mentality.
            </p>
            <p className="text-xl font-bold text-black">
              We don't just sell you the pixels; we help you dream up the universe that lives inside them.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Future Vision */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-black mb-6">
            The Future is <span className="gradient-text">Reactive</span>
          </h2>
          <p className="text-lg text-gray-800 leading-relaxed max-w-3xl mx-auto mb-8">
            We are currently standing at the precipice of a new era in spatial computing and environmental design. M!M Global Trading is leading the charge.
          </p>
          <p className="text-lg text-gray-800 leading-relaxed max-w-3xl mx-auto mb-12">
            We envision a future where architecture is fluid, where walls can change color to suit your mood, and where information is presented to you not through a notification on a phone, but through the ambient intelligence of the room you are standing in.
          </p>

          {/* Final CTA */}
          <div className="relative border-0 overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl p-12 md:p-16">
            <div className="absolute inset-0 bg-white/40 backdrop-blur-md pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
            <div className="absolute inset-0 border-2 border-white/30 rounded-3xl pointer-events-none" />
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-display font-bold text-black mb-4">
                M!M Global Trading
              </h3>
              <div className="space-y-2 text-lg text-gray-800 mb-8">
                <p className="font-semibold">Backed by My Inbox Media®</p>
                <p className="font-semibold">Powered by Intelligence</p>
                <p className="font-semibold">Illuminated by Innovation</p>
              </div>
              <p className="text-2xl md:text-3xl font-display font-bold gradient-text">
                Welcome to the new reality.
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
