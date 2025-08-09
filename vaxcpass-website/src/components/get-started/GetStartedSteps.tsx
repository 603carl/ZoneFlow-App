'use client';

import { motion } from 'framer-motion';
import { Download, UserPlus, Upload, CheckCircle } from 'lucide-react';

const GetStartedSteps = () => {
  const steps = [
    {
      number: '01',
      icon: Download,
      title: 'Download the App',
      description: 'Get VaxCPass from the App Store or Google Play. Available on all devices.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      number: '02',
      icon: UserPlus,
      title: 'Create Account',
      description: 'Sign up with your email. Secure registration with multi-factor authentication.',
      color: 'from-green-400 to-green-600'
    },
    {
      number: '03',
      icon: Upload,
      title: 'Add Certificates',
      description: 'Upload or scan your vaccination certificates. AI-powered verification included.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      number: '04',
      icon: CheckCircle,
      title: 'Start Traveling',
      description: 'Your health records are now secure and ready for any travel destination.',
      color: 'from-orange-400 to-orange-600'
    }
  ];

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
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-dark mb-6">
            Setup Takes Less Than
            <span className="gradient-text block">
              5 Minutes
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our streamlined onboarding process gets you up and running quickly, 
            so you can focus on what matters most - your health and travel plans.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              {/* Step Number */}
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center text-2xl font-bold text-sage-600 mx-auto mb-4">
                  {step.number}
                </div>
                <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-full opacity-20 scale-110`} />
              </div>

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
                className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl mb-6`}
              >
                <step.icon className="w-8 h-8 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-heading font-semibold text-text-dark mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GetStartedSteps;