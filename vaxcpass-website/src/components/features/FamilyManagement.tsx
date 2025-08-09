'use client';

import { motion } from 'framer-motion';
import { Users, UserPlus, Share2, Shield, Baby, Heart } from 'lucide-react';

const FamilyManagement = () => {
  const familyMembers = [
    { name: 'Sarah (Mom)', age: '35', status: 'complete', avatar: '👩' },
    { name: 'Mike (Dad)', age: '37', status: 'complete', avatar: '👨' },
    { name: 'Emma', age: '8', status: 'pending', avatar: '👧' },
    { name: 'Liam', age: '5', status: 'complete', avatar: '👦' }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-sage-50 to-white">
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
            <Users className="w-4 h-4 mr-2" />
            Family Management
          </motion.div>
          
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-text-dark mb-6">
            Manage Your Entire Family's
            <span className="gradient-text block">
              Health Records Securely
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From infants to grandparents, keep your family's vaccination records organized, 
            secure, and easily accessible with our comprehensive family management system.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white rounded-2xl p-6 border-2 border-sage-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-text-dark">Family Dashboard</h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-sage-100 hover:bg-sage-200 rounded-lg flex items-center justify-center transition-colors"
                >
                  <UserPlus className="w-5 h-5 text-sage-600" />
                </motion.button>
              </div>
              
              <div className="space-y-4">
                {familyMembers.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center text-xl">
                        {member.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-text-dark">{member.name}</p>
                        <p className="text-sm text-gray-600">Age {member.age}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${
                        member.status === 'complete' ? 'bg-success' : 'bg-orange-400'
                      }`}></div>
                      <span className={`text-sm font-medium ${
                        member.status === 'complete' ? 'text-success' : 'text-orange-600'
                      }`}>
                        {member.status === 'complete' ? 'Up to date' : 'Pending'}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <div className="flex items-center space-x-2 mb-2">
                  <Heart className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-blue-800">Family Health Score</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-blue-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '85%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                      viewport={{ once: true }}
                      className="bg-blue-600 h-2 rounded-full"
                    />
                  </div>
                  <span className="text-sm font-bold text-blue-800">85%</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {[
              {
                icon: Users,
                title: 'Multi-member Support',
                description: 'Unlimited family members with individual profiles and health records.',
                color: 'from-purple-400 to-purple-600'
              },
              {
                icon: Shield,
                title: 'Individual Profiles',
                description: 'Separate, secure health records for each family member with privacy controls.',
                color: 'from-green-400 to-green-600'
              },
              {
                icon: Share2,
                title: 'Controlled Sharing',
                description: 'Share specific records with healthcare providers while maintaining privacy.',
                color: 'from-blue-400 to-blue-600'
              },
              {
                icon: Baby,
                title: 'Age-appropriate Features',
                description: 'Special considerations for children including growth tracking and pediatric schedules.',
                color: 'from-pink-400 to-pink-600'
              }
            ].map((feature, index) => (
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

        {/* Family Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 lg:p-12 border border-sage-100"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-heading font-bold text-text-dark mb-4">
              Trusted by Families Worldwide
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join thousands of families who trust VaxCPass to keep their health records organized and secure.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: '50,000+', label: 'Family Members' },
              { number: '12,000+', label: 'Active Families' },
              { number: '5.0', label: 'Average Family Size' },
              { number: '98%', label: 'Parent Satisfaction' }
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

export default FamilyManagement;