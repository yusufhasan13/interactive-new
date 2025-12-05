import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast.success('Thank you! We\'ll be in touch soon.', {
        description: 'Your message has been received.',
      });
      setFormData({ name: '', email: '', country: '', message: '' });
      setLoading(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Global Headquarters',
      details: 'Sharjah, UAE',
      color: '#00F0FF',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      details: '+971 XX XXX XXXX',
      color: '#FF6B00',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: 'info@myinboxmedia.com',
      color: '#00FF94',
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
            Let's Build <span className="text-[#00F0FF]">Something Remarkable</span>
          </h1>
          <p className="text-lg md:text-xl text-[#E0E0E0] max-w-3xl mx-auto">
            From concept to commissioning, we're here to help. Get in touch with our team today.
          </p>
        </motion.div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info */}
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-panel border-[var(--glass-border)] h-full">
                <CardHeader className="text-center">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${info.color}20`, color: info.color }}
                  >
                    {info.icon}
                  </div>
                  <CardTitle className="text-white font-display text-lg">{info.title}</CardTitle>
                  <CardDescription className="text-[#E0E0E0]">{info.details}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="glass-panel border-[var(--glass-border)]">
            <CardHeader>
              <CardTitle className="text-2xl font-display text-white">Send Us a Message</CardTitle>
              <CardDescription className="text-[#E0E0E0]">
                Fill out the form below and we'll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Name *</label>
                    <Input
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)] text-white placeholder:text-[#E0E0E0]"
                      data-testid="contact-form-name-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Email *</label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)] text-white placeholder:text-[#E0E0E0]"
                      data-testid="contact-form-email-input"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Country</label>
                  <Input
                    type="text"
                    placeholder="Your country"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)] text-white placeholder:text-[#E0E0E0]"
                    data-testid="contact-form-country-input"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Message *</label>
                  <Textarea
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="min-h-[150px] bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)] text-white placeholder:text-[#E0E0E0]"
                    data-testid="contact-form-message-input"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  size="lg"
                  className="w-full bg-[#00F0FF] hover:bg-[#00D8E6] text-[#050A14] font-semibold"
                  data-testid="contact-form-submit-button"
                >
                  {loading ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}