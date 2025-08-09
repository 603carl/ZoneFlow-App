'use client';

import { motion } from 'framer-motion';
import { Shield, Zap, Users, Globe } from 'lucide-react';
import Button from '@/components/ui/Button';

const FeaturesHero = () => {
  const highlights = [
    { icon: Shield, text: 'Military-grade encryption' },
    { icon: Zap, text: 'Instant verification' },
    { icon: Users, text: 'Family management' },
    { icon: Globe, text: 'Global coverage' },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sage-50 via-white to-sage-100 pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-40 h-40 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-sage-300 rounded-full blur-3xl"></div>
      </div>

      <div className="container-width relative z-10">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 bg-sage-100 text-sage-700 text-sm font-medium rounded-full mb-6"
          >
            <Shield className="w-4 h-4 mr-2" />
            Comprehensive Features
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl lg:text-6xl font-heading font-bold text-text-dark mb-6 text-balance"
          >
            Everything You Need for
            <span className="gradient-text block">
              Professional Health Management
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg lg:text-xl text-gray-600 mb-8 max-w-4xl mx-auto text-balance"
          >
            From secure certificate storage to intelligent travel planning, VaxCPass provides 
            enterprise-grade tools for individuals, families, and healthcare professionals worldwide.
          </motion.p>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center items-center gap-6 mb-8"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.text}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="flex items-center space-x-2 px-4 py-2 bg-white/70 backdrop-blur-sm rounded-xl border border-sage-100"
              >
                <highlight.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-gray-700">{highlight.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => window.location.href = '/get-started'}
              className="text-lg px-8 py-4"
            >
              Start Free Trial
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesHero;