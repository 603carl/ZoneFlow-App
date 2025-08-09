'use client';

import { motion } from 'framer-motion';
import { Shield, QrCode, Clock, FileCheck, ScanLine, Lock } from 'lucide-react';

const CertificateManagement = () => {
  const features = [
    {
      icon: Shield,
      title: 'Secure Storage',
      description: 'Military-grade encryption protects your vaccination certificates with the same security standards used by government agencies.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: QrCode,
      title: 'QR Code Scanning',
      description: 'Instantly import certificates by scanning QR codes with our advanced OCR technology that recognizes all major formats.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Clock,
      title: 'Expiration Tracking',
      description: 'Automatic alerts notify you before certificates expire, ensuring you never miss important renewal deadlines.',
      color: 'from-orange-400 to-orange-600'
    },
    {
      icon: FileCheck,
      title: 'Digital Signatures',
      description: 'Tamper-proof verification using cryptographic signatures ensures certificate authenticity and prevents fraud.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: ScanLine,
      title: 'Multiple Formats',
      description: 'Support for WHO, CDC, EU Digital COVID Certificate, and 50+ other international vaccination certificate formats.',
      color: 'from-red-400 to-red-600'
    },
    {
      icon: Lock,
      title: 'Privacy First',
      description: 'Zero-knowledge architecture means even we cannot access your personal health information.',
      color: 'from-indigo-400 to-indigo-600'
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-width">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 bg-sage-100 text-sage-700 text-sm font-medium rounded-full mb-6"
          >
            <Shield className="w-4 h-4 mr-2" />
            Certificate Management
          </motion.div>
          
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-text-dark mb-6">
            Secure Storage with
            <span className="gradient-text block">
              Military-Grade Encryption
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Your vaccination certificates deserve the highest level of security. Our enterprise-grade 
            storage system protects your health data with the same standards used by financial institutions.
          </p>
        </motion.div>

        {/* Main Visual + Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10">
              {/* Main Certificate Card */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-white rounded-2xl p-6 border-2 border-sage-200 max-w-md mx-auto"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-sage rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Status</p>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-success rounded-full mr-1"></div>
                      <span className="text-sm font-medium text-success">Verified</span>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-text-dark mb-2">COVID-19 Vaccination</h3>
                <p className="text-sm text-gray-600 mb-4">Pfizer-BioNTech • 2 doses completed</p>
                
                <div className="bg-sage-50 rounded-xl p-4 mb-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">First Dose</p>
                      <p className="font-medium">Jan 15, 2024</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Second Dose</p>
                      <p className="font-medium">Feb 12, 2024</p>
                    </div>
                  </div>
                </div>
                
                <div className="w-16 h-16 bg-gray-100 rounded-lg mx-auto flex items-center justify-center">
                  <QrCode className="w-8 h-8 text-gray-400" />
                </div>
              </motion.div>

              {/* Floating Security Badges */}
              <motion.div
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center"
              >
                <Lock className="w-8 h-8 text-white" />
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center"
              >
                <FileCheck className="w-6 h-6 text-white" />
              </motion.div>
            </div>

            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-sage rounded-full blur-3xl opacity-10 scale-150"></div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="p-6 bg-white rounded-xl border border-gray-100 hover:border-sage-200 transition-all duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-heading font-semibold text-text-dark mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Security Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-sage-50 to-sage-100 rounded-2xl p-8 lg:p-12"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-heading font-bold text-text-dark mb-4">
              Security You Can Trust
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our security infrastructure meets the highest industry standards for protecting sensitive health information.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: '256-bit', label: 'AES Encryption' },
              { number: '99.99%', label: 'Uptime SLA' },
              { number: 'ISO 27001', label: 'Certified' },
              { number: 'Zero', label: 'Data Breaches' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-2xl lg:text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CertificateManagement;