'use client';

import { motion } from 'framer-motion';
import { Check, Shield } from 'lucide-react';

const PricingHero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sage-50 via-white to-sage-100 pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="container-width relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 bg-sage-100 text-sage-700 text-sm font-medium rounded-full mb-6"
          >
            <Shield className="w-4 h-4 mr-2" />
            Simple, Transparent Pricing
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl lg:text-6xl font-heading font-bold text-text-dark mb-6 text-balance"
          >
            Choose the Perfect Plan for
            <span className="gradient-text block">
              Your Health Management Needs
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg lg:text-xl text-gray-600 mb-8 max-w-3xl mx-auto text-balance"
          >
            From individual travelers to large families and healthcare professionals, 
            we have a plan that fits your needs. Start with a free trial today.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center items-center gap-6 mb-8"
          >
            {[
              'No setup fees',
              'Cancel anytime',
              '30-day free trial',
              '24/7 support'
            ].map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="flex items-center space-x-2"
              >
                <Check className="w-4 h-4 text-success" />
                <span className="text-sm font-medium text-gray-700">{feature}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingHero;