'use client';

import { motion } from 'framer-motion';
import { ScanLine, CheckCircle, History, QrCode, Users, Zap } from 'lucide-react';

const VerificationSystem = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-flex items-center px-4 py-2 bg-sage-100 text-sage-700 text-sm font-medium rounded-full mb-6"
          >
            <ScanLine className="w-4 h-4 mr-2" />
            Verification System
          </motion.div>
          
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-text-dark mb-6">
            Professional-Grade Scanning for
            <span className="gradient-text block">
              Healthcare Providers
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Instant certificate verification with comprehensive audit trails. 
            Trusted by healthcare professionals and institutions worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {[
              { icon: ScanLine, title: 'Professional Scanner', desc: 'Advanced scanning technology for instant certificate verification' },
              { icon: CheckCircle, title: 'Real-time Validation', desc: 'Instant verification against official databases worldwide' },
              { icon: History, title: 'Audit Trail', desc: 'Complete verification history with timestamp and location data' },
              { icon: QrCode, title: 'QR Code Generation', desc: 'Create tamper-proof verifiable certificates' },
              { icon: Users, title: 'Bulk Verification', desc: 'Process multiple certificates simultaneously' },
              { icon: Zap, title: 'Instant Results', desc: 'Get verification results in under 2 seconds' }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-text-dark">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white rounded-2xl p-6 border-2 border-sage-200">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-text-dark mb-2">Verification Scanner</h3>
                <p className="text-sm text-gray-600">Scan to verify certificate authenticity</p>
              </div>
              
              <div className="relative mb-6">
                <div className="w-48 h-48 mx-auto bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-32 h-32 border-4 border-primary rounded-xl flex items-center justify-center"
                  >
                    <QrCode className="w-16 h-16 text-primary" />
                  </motion.div>
                </div>
                <motion.div
                  animate={{ y: [0, -100, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-70"
                />
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                  <div>
                    <p className="font-semibold text-green-800">Certificate Verified</p>
                    <p className="text-sm text-green-600">Valid COVID-19 vaccination record</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VerificationSystem;