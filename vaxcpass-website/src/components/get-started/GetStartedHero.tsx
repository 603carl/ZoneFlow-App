'use client';

import { motion } from 'framer-motion';
import { Shield, Check, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

const GetStartedHero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sage-50 via-white to-sage-100 pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="container-width relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 bg-sage-100 text-sage-700 text-sm font-medium rounded-full mb-6"
          >
            <Shield className="w-4 h-4 mr-2" />
            Start Your Free Trial Today
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl lg:text-6xl font-heading font-bold text-text-dark mb-6 text-balance"
          >
            Get Started with
            <span className="gradient-text block">
              VaxCPass in Minutes
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg lg:text-xl text-gray-600 mb-8 text-balance"
          >
            Join thousands of travelers and healthcare professionals who trust VaxCPass 
            for secure vaccination management. Setup takes less than 5 minutes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center items-center gap-6 mb-8"
          >
            {[
              'No credit card required',
              '30-day free trial',
              'Cancel anytime',
              'Military-grade security'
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
              className="text-lg px-8 py-4"
              onClick={() => {
                // In a real app, this would redirect to app registration
                alert('Demo: This would redirect to app registration/download');
              }}
            >
              Start Free Trial
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="text-lg px-8 py-4"
              onClick={() => window.location.href = '/demo'}
            >
              Watch Demo
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-sm text-gray-500 mt-6"
          >
            Trusted by 10,000+ users worldwide • GDPR & HIPAA compliant
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default GetStartedHero;