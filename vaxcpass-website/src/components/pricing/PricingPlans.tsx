'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Users, Shield, Zap } from 'lucide-react';
import Button from '@/components/ui/Button';

const PricingPlans = () => {
  const plans = [
    {
      name: 'Individual',
      description: 'Perfect for solo travelers and professionals',
      monthlyPrice: 45.99,
      yearlyPrice: 500,
      savingsText: 'Save $40',
      featured: false,
      icon: Users,
      features: [
        'Up to 50 certificates',
        'Basic travel planning',
        'Standard export formats',
        'Email support',
        'Mobile app access',
        'Secure cloud storage',
        'QR code scanning',
        'Basic verification'
      ],
      cta: 'Start Individual Plan',
      bestFor: 'Solo travelers and professionals'
    },
    {
      name: 'Family',
      description: 'Ideal for families and small groups',
      monthlyPrice: 99,
      yearlyPrice: 1120,
      savingsText: 'Save $40',
      featured: true,
      icon: Shield,
      features: [
        'Up to 5 family members',
        'Advanced travel planning',
        'Priority support',
        'Family health dashboard',
        'All Individual features',
        'Shared family calendar',
        'Child-specific schedules',
        'Emergency contacts'
      ],
      cta: 'Start Family Plan',
      bestFor: 'Families and small groups'
    },
    {
      name: 'Premium',
      description: 'For healthcare professionals and large families',
      monthlyPrice: 149,
      yearlyPrice: 1590,
      savingsText: 'Save $60',
      featured: false,
      icon: Zap,
      features: [
        'Unlimited members',
        'Verification badge',
        'Professional scanning tools',
        'Advanced analytics',
        'Dedicated support',
        'All Family features',
        'API access',
        'White-label options'
      ],
      cta: 'Start Premium Plan',
      bestFor: 'Healthcare professionals and large families'
    }
  ];

  const [billingPeriod, setBillingPeriod] = React.useState<'monthly' | 'yearly'>('yearly');

  return (
    <section className="section-padding bg-white">
      <div className="container-width">
        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="bg-sage-100 p-1 rounded-xl">
            <div className="flex space-x-1">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  billingPeriod === 'monthly'
                    ? 'bg-white text-sage-700 shadow-sm'
                    : 'text-sage-600 hover:text-sage-700'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod('yearly')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  billingPeriod === 'yearly'
                    ? 'bg-white text-sage-700 shadow-sm'
                    : 'text-sage-600 hover:text-sage-700'
                }`}
              >
                Yearly
                <span className="ml-2 text-xs bg-success text-white px-2 py-0.5 rounded-full">
                  Save up to $60
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-8 rounded-2xl border-2 transition-all duration-300 ${
                plan.featured
                  ? 'border-primary bg-gradient-to-br from-sage-50 to-white scale-105 lg:scale-110'
                  : 'border-gray-200 bg-white hover:border-sage-200'
              }`}
            >
              {/* Featured Badge */}
              {plan.featured && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-white px-6 py-2 rounded-full text-sm font-medium"
                >
                  Most Popular
                </motion.div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                  plan.featured 
                    ? 'bg-gradient-sage' 
                    : 'bg-gradient-to-br from-gray-100 to-gray-200'
                }`}>
                  <plan.icon className={`w-8 h-8 ${plan.featured ? 'text-white' : 'text-gray-600'}`} />
                </div>
                
                <h3 className="text-2xl font-heading font-bold text-text-dark mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 text-sm mb-6">
                  {plan.description}
                </p>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-4xl font-bold text-text-dark">
                      ${billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                    </span>
                    <span className="text-gray-600 ml-2">
                      /{billingPeriod === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>
                  {billingPeriod === 'yearly' && (
                    <p className="text-sm text-success font-medium">
                      {plan.savingsText}
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <Button
                  variant={plan.featured ? 'primary' : 'secondary'}
                  size="lg"
                  className="w-full mb-6"
                  onClick={() => window.location.href = '/get-started'}
                >
                  {plan.cta}
                </Button>

                <p className="text-xs text-gray-500">
                  Best for: {plan.bestFor}
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-4">
                <h4 className="font-semibold text-text-dark mb-4">What's included:</h4>
                {plan.features.map((feature, featureIndex) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: featureIndex * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      plan.featured ? 'bg-success' : 'bg-sage-100'
                    }`}>
                      <Check className={`w-3 h-3 ${plan.featured ? 'text-white' : 'text-sage-600'}`} />
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enterprise Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center p-8 bg-gradient-to-br from-sage-50 to-sage-100 rounded-2xl"
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-heading font-bold text-text-dark mb-4">
              Need an Enterprise Solution?
            </h3>
            <p className="text-gray-600 mb-6">
              For hospitals, clinics, and large organizations requiring custom integrations, 
              advanced compliance features, and dedicated support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                size="lg"
                onClick={() => window.location.href = '/contact'}
              >
                Contact Sales
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => window.location.href = '/demo'}
              >
                Schedule Demo
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingPlans;