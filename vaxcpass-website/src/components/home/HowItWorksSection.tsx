'use client';

import { motion } from 'framer-motion';
import { Upload, CheckCircle, Plane, Share2, ArrowRight } from 'lucide-react';

const HowItWorksSection = () => {
  const steps = [
    {
      number: '01',
      icon: Upload,
      title: 'Upload',
      subtitle: 'Scan or upload certificates',
      description: 'Simply scan your vaccination certificates using our secure scanner or upload existing digital files. Our AI validates the information automatically.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      number: '02',
      icon: CheckCircle,
      title: 'Verify',
      subtitle: 'Automatic validation and verification',
      description: 'Our system performs instant validation using official databases and digital signatures to ensure your certificates are authentic and tamper-proof.',
      color: 'from-green-400 to-green-600'
    },
    {
      number: '03',
      icon: Plane,
      title: 'Travel',
      subtitle: 'Get real-time requirement updates',
      description: 'Receive automatic updates about vaccination requirements for your destinations, with smart alerts for missing vaccines or expiring certificates.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      number: '04',
      icon: Share2,
      title: 'Export',
      subtitle: 'Share when needed',
      description: 'Generate verifiable health reports in multiple formats for border control, employers, or healthcare providers with just one tap.',
      color: 'from-orange-400 to-orange-600'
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
            <CheckCircle className="w-4 h-4 mr-2" />
            How It Works
          </motion.div>
          
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-text-dark mb-6">
            Get Started in
            <span className="gradient-text block">
              Four Simple Steps
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From upload to verification, VaxCPass makes managing your vaccination certificates 
            effortless with our streamlined four-step process.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-1/2 transform -translate-x-1/2 w-full max-w-4xl">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="h-0.5 bg-gradient-to-r from-sage-200 via-sage-300 to-sage-200 origin-left"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Step Card */}
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 text-center"
                >
                  {/* Step Number */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    viewport={{ once: true }}
                    className="relative mx-auto mb-6"
                  >
                    <div className="w-16 h-16 bg-white border-4 border-sage-200 rounded-full flex items-center justify-center text-2xl font-bold text-sage-600 relative z-10">
                      {step.number}
                    </div>
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-full opacity-20 scale-110`} />
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl mb-6 shadow-lg`}
                  >
                    <step.icon className="w-10 h-10 text-white" />
                  </motion.div>

                  {/* Content */}
                  <div className="px-4">
                    <h3 className="text-2xl font-heading font-bold text-text-dark mb-2">
                      {step.title}
                    </h3>
                    <p className="text-primary font-medium mb-4">
                      {step.subtitle}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>

                {/* Arrow - Desktop */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.8 }}
                    viewport={{ once: true }}
                    className="hidden lg:block absolute top-24 -right-4 z-20"
                  >
                    <div className="w-8 h-8 bg-white border-2 border-sage-200 rounded-full flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-sage-500" />
                    </div>
                  </motion.div>
                )}

                {/* Arrow - Mobile */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.8 }}
                    viewport={{ once: true }}
                    className="lg:hidden flex justify-center mt-6"
                  >
                    <div className="w-8 h-8 bg-sage-100 rounded-full flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-sage-500 transform rotate-90" />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6">
            Ready to simplify your vaccination management?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/get-started'}
            className="inline-flex items-center px-8 py-4 bg-gradient-sage text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300"
          >
            Get Started Now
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

export default HowItWorksSection;