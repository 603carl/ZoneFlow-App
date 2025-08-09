'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Shield, Users, Star } from 'lucide-react';
import Button from '@/components/ui/Button';

const GetStartedCTA = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-sage-50 to-white">
      <div className="container-width">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-dark mb-6">
              Ready to Secure Your Health Records?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied users who trust VaxCPass for their vaccination management. 
              Start your free trial today and experience the difference.
            </p>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-text-dark mb-2">10,000+</h3>
                <p className="text-gray-600 text-sm">Trusted Users</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-text-dark mb-2">100%</h3>
                <p className="text-gray-600 text-sm">Secure & Private</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center mb-4">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-text-dark mb-2">4.9/5</h3>
                <p className="text-gray-600 text-sm">User Rating</p>
              </motion.div>
            </div>

            {/* Final CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 border border-sage-200"
            >
              <h3 className="text-xl font-heading font-semibold text-text-dark mb-4">
                Start Your 30-Day Free Trial
              </h3>
              <p className="text-gray-600 mb-6">
                No credit card required. Cancel anytime. Full access to all features.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                  Download VaxCPass
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  className="text-lg px-8 py-4"
                  onClick={() => window.location.href = '/contact'}
                >
                  Have Questions?
                </Button>
              </div>

              <p className="text-xs text-gray-500 mt-6">
                Available on iOS and Android • GDPR & HIPAA Compliant • Military-Grade Security
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GetStartedCTA;