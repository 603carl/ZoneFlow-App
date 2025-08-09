import type { Metadata } from 'next';
import PricingHero from '@/components/pricing/PricingHero';
import PricingPlans from '@/components/pricing/PricingPlans';
import PricingFAQ from '@/components/pricing/PricingFAQ';

export const metadata: Metadata = {
  title: 'Pricing - Choose Your VaxCPass Plan',
  description: 'Choose the perfect VaxCPass plan for individuals, families, or healthcare professionals. Start with our free trial today.',
  keywords: ['vaccination app pricing', 'health certificate management cost', 'family health plans', 'professional verification tools'],
};

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <PricingPlans />
      <PricingFAQ />
    </>
  );
}