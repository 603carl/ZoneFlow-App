'use client';

import { motion } from 'framer-motion';
import { Plane, Globe, AlertTriangle, Calendar, FileText, Zap } from 'lucide-react';

const TravelPlanning = () => {
  const features = [
    {
      icon: Globe,
      title: 'Destination Requirements',
      description: 'Real-time country-specific vaccination requirements updated from official government and WHO sources.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: AlertTriangle,
      title: 'Vaccination Alerts',
      description: 'Smart notifications for missing vaccines, expired certificates, and changing travel requirements.',
      color: 'from-orange-400 to-orange-600'
    },
    {
      icon: Calendar,
      title: 'Trip Management',
      description: 'Organize multiple trips with custom timelines, reminders, and preparation checklists.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: FileText,
      title: 'Health Advisories',
      description: 'Latest travel health information including disease outbreaks, seasonal risks, and prevention tips.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Zap,
      title: 'Export Capabilities',
      description: 'Generate comprehensive travel health reports for border control and embassy requirements.',
      color: 'from-red-400 to-red-600'
    },
    {
      icon: Plane,
      title: 'Smart Recommendations',
      description: 'AI-powered suggestions for vaccinations based on your travel history and destination patterns.',
      color: 'from-indigo-400 to-indigo-600'
    }
  ];

  const destinations = [
    { country: 'Thailand', requirement: 'Yellow Fever if arriving from endemic areas', status: 'complete' },
    { country: 'Brazil', requirement: 'Yellow Fever required', status: 'missing' },
    { country: 'Japan', requirement: 'No specific requirements', status: 'complete' },
    { country: 'South Africa', requirement: 'Yellow Fever if arriving from endemic areas', status: 'complete' }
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
            <Plane className="w-4 h-4 mr-2" />
            Travel Planning
          </motion.div>
          
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-text-dark mb-6">
            Intelligent Travel Planning with
            <span className="gradient-text block">
              Real-time Requirements
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Never worry about vaccination requirements again. Our AI-powered system provides 
            real-time updates and smart recommendations for every destination worldwide.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Travel Dashboard Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10">
              {/* Main Dashboard */}
              <div className="bg-white rounded-2xl p-6 border-2 border-sage-200">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-text-dark">Travel Dashboard</h3>
                  <div className="w-8 h-8 bg-gradient-sage rounded-lg flex items-center justify-center">
                    <Plane className="w-4 h-4 text-white" />
                  </div>
                </div>
                
                {/* Upcoming Trip */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Next Trip</span>
                    <span className="text-xs text-blue-600 font-medium">15 days left</span>
                  </div>
                  <h4 className="text-lg font-bold text-text-dark">Brazil • São Paulo</h4>
                  <p className="text-sm text-gray-600">March 15-22, 2024</p>
                </div>
                
                {/* Requirements List */}
                <div className="space-y-3">
                  <h5 className="text-sm font-medium text-gray-700 mb-3">Vaccination Requirements</h5>
                  {destinations.slice(0, 2).map((dest, index) => (
                    <motion.div
                      key={dest.country}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-medium text-text-dark">{dest.country}</p>
                        <p className="text-xs text-gray-600">{dest.requirement}</p>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${
                        dest.status === 'complete' ? 'bg-success' : 'bg-orange-400'
                      }`}></div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating Alert */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-orange-100 border-2 border-orange-200 rounded-xl p-3 max-w-xs"
              >
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-orange-800">Action Required</p>
                    <p className="text-xs text-orange-600">Yellow Fever vaccination needed for Brazil</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 to-purple-100/20 rounded-full blur-3xl scale-150"></div>
          </motion.div>

          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ x: 10 }}
                className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/70 transition-all duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-heading font-semibold text-text-dark mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Global Coverage Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 lg:p-12 border border-sage-100"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-heading font-bold text-text-dark mb-4">
              Worldwide Coverage
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our database covers vaccination requirements for every destination, 
              updated in real-time from official sources.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: '195+', label: 'Countries Covered' },
              { number: '24/7', label: 'Real-time Updates' },
              { number: '50+', label: 'Official Sources' },
              { number: '99.9%', label: 'Accuracy Rate' }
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

export default TravelPlanning;