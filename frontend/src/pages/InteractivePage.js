import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Mic, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import axios from 'axios';
import { Link } from 'react-router-dom';

const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

export default function InteractivePage() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerateAI = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${backendUrl}/api/ai/test`, {
        prompt: prompt.trim(),
      });
      
      if (res.data.error) {
        toast.error(`AI Error: ${res.data.error}`);
        setResponse('');
      } else {
        setResponse(res.data.response);
        toast.success('AI response generated!');
      }
    } catch (error) {
      toast.error('Failed to connect to AI service');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      title: 'Whisper Your Mind',
      description: 'Generative AI experience that visualizes dreams via voice or text',
      icon: <Mic className="w-6 h-6" />,
    },
    {
      title: 'Realtime Holobox',
      description: 'Beam your CEO as a live, 4K holographic presence',
      icon: <Sparkles className="w-6 h-6" />,
    },
    {
      title: 'Digital Gamification',
      description: 'From Tic-Tac-Toe in malls to Interactive Treadmills',
      icon: <Sparkles className="w-6 h-6" />,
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
            <Sparkles className="w-10 h-10 text-[#00FF94]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            From Viewers to <span className="text-[#00FF94]">Dreamers</span>
          </h1>
          <p className="text-lg md:text-xl text-[#E0E0E0] max-w-3xl mx-auto">
            We move beyond static display into the realm of "Phygital" engagement. Using cutting-edge AI and kinetic sensors, we turn passive spaces into reactive environments.
          </p>
        </motion.div>
      </section>

      {/* AI Demo */}
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="glass-panel border-[var(--glass-border)]" data-testid="ai-demo-card">
            <CardHeader>
              <CardTitle className="text-2xl font-display text-white mb-2">
                Try "Whisper Your Mind" Demo
              </CardTitle>
              <CardDescription className="text-[#E0E0E0]">
                Experience our Generative AI powered by Gemini 2.0 Flash. Share a thought or dream, and watch the AI respond.
              </CardDescription>
            </CardHeader>
            <div className="p-6 space-y-4">
              <Textarea
                placeholder="Describe a dream, memory, or creative thought..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[120px] bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)] text-white placeholder:text-[#E0E0E0]"
                data-testid="ai-prompt-input"
              />
              <Button
                onClick={handleGenerateAI}
                disabled={loading}
                className="w-full bg-[#00FF94] hover:bg-[#00E686] text-[#050A14] font-semibold"
                data-testid="ai-generate-button"
              >
                {loading ? (
                  'Generating...'
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Generate AI Response
                  </>
                )}
              </Button>

              {response && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-panel p-6 rounded-xl mt-6"
                  data-testid="ai-response-display"
                >
                  <h4 className="text-sm font-semibold text-[#00FF94] mb-2">AI Response:</h4>
                  <p className="text-[#E0E0E0] whitespace-pre-wrap">{response}</p>
                </motion.div>
              )}
            </div>
          </Card>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8 text-center">
          Interactive Solutions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-2xl p-6 glass-hover"
            >
              <div className="w-12 h-12 rounded-lg bg-[rgba(0,255,148,0.15)] flex items-center justify-center mb-4 text-[#00FF94]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-display font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-[#E0E0E0]">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Transform Your Space with Interactive AI
          </h2>
          <p className="text-[#E0E0E0] mb-6">Let's create an immersive experience for your audience.</p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-[#00FF94] hover:bg-[#00E686] text-[#050A14] font-semibold"
              data-testid="interactive-cta-button"
            >
              Get Started
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}