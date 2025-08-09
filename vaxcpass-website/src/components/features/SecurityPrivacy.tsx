'use client';

import { motion } from 'framer-motion';
import { Shield, Lock, Eye, FileText, Server, UserCheck } from 'lucide-react';

const SecurityPrivacy = () => {
  const securityFeatures = [
    {
      icon: Lock,
      title: 'End-to-end Encryption',
      description: 'All data encrypted with AES-256 encryption, ensuring your information is protected both in transit and at rest.',
      color: 'from-red-400 to-red-600'
    },
    {
      icon: Server,
      title: 'Row-level Security',
      description: 'Database-level isolation ensures complete user data separation with zero-trust architecture.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: FileText,
      title: 'Audit Logging',
      description: 'Complete activity tracking with immutable logs for compliance and security monitoring.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Shield,
      title: 'GDPR Compliance',
      description: 'Full compliance with global privacy regulations including GDPR, CCPA, and HIPAA standards.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: Eye,
      title: 'Privacy by Design',
      description: 'Zero-knowledge architecture means we cannot access your personal health information.',
      color: 'from-orange-400 to-orange-600'
    },
    {
      icon: UserCheck,
      title: 'Multi-factor Authentication',
      description: 'Advanced MFA with biometric options for secure access without storing biometric data.',
      color: 'from-indigo-400 to-indigo-600'
    }
  ];

  const complianceStandards = [
    { name: 'ISO 27001', description: 'Information Security Management', icon: '🔒' },
    { name: 'SOC 2 Type II', description: 'Security, Availability & Privacy', icon: '✅' },
    { name: 'GDPR', description: 'EU Privacy Regulation', icon: '🛡️' },
    { name: 'HIPAA', description: 'Health Information Privacy', icon: '🏥' },
    { name: 'CCPA', description: 'California Consumer Privacy', icon: '📋' },
    { name: 'PIPEDA', description: 'Canadian Privacy Act', icon: '🍁' }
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
            className="inline-flex items-center px-4 py-2 bg-sage-100 text-sage-700 text-sm font-medium rounded-full mb-6"
          >
            <Shield className="w-4 h-4 mr-2" />
            Security & Privacy
          </motion.div>
          
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-text-dark mb-6">
            Enterprise-Grade Security with
            <span className="gradient-text block">
              Privacy by Design
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Your health data deserves the highest level of protection. Our zero-knowledge architecture 
            ensures your information remains private and secure, even from us.
          </p>
        </motion.div>

        {/* Security Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="p-6 bg-white rounded-xl border border-gray-100 hover:border-sage-200 transition-all duration-300"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-heading font-semibold text-text-dark mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Compliance Standards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-sage-50 to-sage-100 rounded-2xl p-8 lg:p-12 mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-heading font-bold text-text-dark mb-4">
              Compliance & Certifications
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We meet and exceed the highest industry standards for data protection and privacy compliance.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {complianceStandards.map((standard, index) => (
              <motion.div
                key={standard.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-white rounded-xl border border-sage-200 hover:border-sage-300 transition-all duration-300"
              >
                <div className="text-3xl mb-2">{standard.icon}</div>
                <div className="font-semibold text-text-dark text-sm mb-1">{standard.name}</div>
                <div className="text-xs text-gray-600">{standard.description}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Zero Knowledge Architecture */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <div>
            <h3 className="text-2xl lg:text-3xl font-heading font-bold text-text-dark mb-6">
              Zero-Knowledge Architecture
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our revolutionary zero-knowledge architecture ensures that your personal health information 
              is encrypted on your device before it ever reaches our servers. This means that even we, 
              as the service provider, cannot access your private health data.
            </p>
            
            <div className="space-y-4">
              {[
                { title: 'Client-side Encryption', desc: 'Data encrypted on your device before transmission' },
                { title: 'Private Keys', desc: 'You control the encryption keys, not us' },
                { title: 'Selective Sharing', desc: 'Choose exactly what to share and with whom' },
                { title: 'No Biometric Storage', desc: 'Authentication without storing biometric data' }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-3"
                >
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-medium text-text-dark">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white rounded-2xl p-6 border-2 border-sage-200">
              <div className="text-center mb-6">
                <h4 className="text-lg font-bold text-text-dark">Data Flow Diagram</h4>
                <p className="text-sm text-gray-600">How your data stays private</p>
              </div>
              
              <div className="space-y-4">
                <motion.div
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg"
                >
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">Your Device (Encrypted)</span>
                </motion.div>
                
                <div className="flex justify-center">
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-sage-400"
                  >
                    ↓
                  </motion.div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-gray-400 rounded-lg flex items-center justify-center">
                    <Lock className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">Our Servers (Still Encrypted)</span>
                </div>
                
                <div className="text-center">
                  <p className="text-xs text-gray-500 italic">
                    We never see your unencrypted data
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SecurityPrivacy;