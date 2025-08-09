'use client';

import { motion } from 'framer-motion';
import { Shield, Users, Globe, Star, Quote } from 'lucide-react';

const SocialProofSection = () => {
  const stats = [
    {
      number: '10,000+',
      label: 'Users Trust VaxCPass',
      icon: Users,
      description: 'Active users worldwide'
    },
    {
      number: '195+',
      label: 'Countries Supported',
      icon: Globe,
      description: 'Global coverage'
    },
    {
      number: '99.9%',
      label: 'Uptime Guarantee',
      icon: Shield,
      description: 'Reliable service'
    },
    {
      number: '4.9/5',
      label: 'User Rating',
      icon: Star,
      description: 'Highly rated app'
    }
  ];

  const securityBadges = [
    {
      title: 'ISO 27001',
      subtitle: 'Information Security',
      icon: '🔒'
    },
    {
      title: 'GDPR',
      subtitle: 'Compliant',
      icon: '🛡️'
    },
    {
      title: 'SOC 2',
      subtitle: 'Type II',
      icon: '✅'
    },
    {
      title: 'HIPAA',
      subtitle: 'Compliant',
      icon: '🏥'
    }
  ];

  const testimonials = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Travel Medicine Specialist',
      company: 'International Health Clinic',
      content: 'VaxCPass has revolutionized how we manage patient vaccination records. The verification system is incredibly reliable and saves us hours of manual work.',
      rating: 5,
      avatar: '👩‍⚕️'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Business Traveler',
      company: 'Global Consulting Firm',
      content: 'As someone who travels internationally every month, VaxCPass gives me peace of mind. I always know my vaccination status and travel requirements instantly.',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      name: 'Jennifer Kim',
      role: 'Family Health Manager',
      company: 'Family of 5',
      content: 'Managing vaccination records for our entire family used to be a nightmare. VaxCPass makes it simple and secure. The family sharing feature is brilliant.',
      rating: 5,
      avatar: '👩‍👧‍👦'
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-sage-50 to-white">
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
            Trusted Worldwide
          </motion.div>
          
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-text-dark mb-6">
            Trusted by Thousands of
            <span className="gradient-text block">
              Travelers & Healthcare Professionals
            </span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="text-center p-6 bg-white rounded-2xl border border-sage-100 hover:border-sage-200 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-sage rounded-xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-text-dark mb-2">{stat.number}</div>
              <div className="text-sm font-medium text-gray-900 mb-1">{stat.label}</div>
              <div className="text-xs text-gray-600">{stat.description}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Security Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-center text-xl font-heading font-semibold text-text-dark mb-8">
            Enterprise-Grade Security & Compliance
          </h3>
          <div className="flex justify-center items-center flex-wrap gap-6">
            {securityBadges.map((badge, index) => (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-3 px-6 py-4 bg-white rounded-xl border border-sage-100 hover:border-sage-200 transition-all duration-300"
              >
                <span className="text-2xl">{badge.icon}</span>
                <div>
                  <div className="font-semibold text-text-dark">{badge.title}</div>
                  <div className="text-sm text-gray-600">{badge.subtitle}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-center text-xl font-heading font-semibold text-text-dark mb-12">
            What Our Users Say
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="relative p-6 bg-white rounded-2xl border border-sage-100 hover:border-sage-200 transition-all duration-300"
              >
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-sage-300 mb-4" />
                
                {/* Content */}
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.content}"
                </p>
                
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center text-xl mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-text-dark">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-xs text-sage-600">{testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6">
            Join thousands of satisfied users who trust VaxCPass
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/get-started'}
            className="inline-flex items-center px-8 py-4 bg-gradient-sage text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300"
          >
            Start Your Free Trial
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

export default SocialProofSection;