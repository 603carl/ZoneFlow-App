'use client';

import { motion } from 'framer-motion';
import { 
  Shield, 
  Plane, 
  ScanLine, 
  Users, 
  FileCheck, 
  Lock,
  Clock,
  Globe
} from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: 'Certificate Management',
      description: 'Secure storage with military-grade encryption for all your vaccination certificates.',
      gradient: 'from-sage-400 to-sage-600'
    },
    {
      icon: Plane,
      title: 'Travel Planning',
      description: 'Automatic requirement checking for your destination with real-time updates.',
      gradient: 'from-blue-400 to-blue-600'
    },
    {
      icon: ScanLine,
      title: 'Verification System',
      description: 'Professional-grade scanning and instant verification for healthcare providers.',
      gradient: 'from-purple-400 to-purple-600'
    },
    {
      icon: Users,
      title: 'Family Management',
      description: 'Multi-member support with individual profiles and controlled sharing.',
      gradient: 'from-green-400 to-green-600'
    },
    {
      icon: FileCheck,
      title: 'Export Capabilities',
      description: 'Multiple format support for sharing and printing when needed.',
      gradient: 'from-orange-400 to-orange-600'
    },
    {
      icon: Lock,
      title: 'Privacy First',
      description: 'End-to-end encryption with no biometric data collection.',
      gradient: 'from-red-400 to-red-600'
    },
    {
      icon: Clock,
      title: 'Real-time Alerts',
      description: 'Automatic notifications for expiring certificates and travel requirements.',
      gradient: 'from-yellow-400 to-yellow-600'
    },
    {
      icon: Globe,
      title: 'Global Coverage',
      description: 'Support for vaccination requirements across 195+ countries worldwide.',
      gradient: 'from-indigo-400 to-indigo-600'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  return (
    <section id="features" className="section-padding bg-white">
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
            Powerful Features
          </motion.div>
          
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-text-dark mb-6">
            Everything You Need for
            <span className="gradient-text block">
              Secure Health Management
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From certificate storage to travel planning, VaxCPass provides comprehensive tools 
            to manage your health documentation with enterprise-grade security.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.2 }
              }}
              className="group relative p-6 bg-white rounded-2xl border border-gray-100 hover:border-sage-200 transition-all duration-300"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
                className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-2xl mb-4 group-hover:shadow-lg transition-shadow duration-300`}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-heading font-semibold text-text-dark mb-3 group-hover:text-primary transition-colors duration-200">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-sage-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6">
            Ready to experience the future of vaccination management?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/features'}
            className="inline-flex items-center px-8 py-4 bg-gradient-sage text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300"
          >
            Explore All Features
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="ml-2"
            >
              →
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;