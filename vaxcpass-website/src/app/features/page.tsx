import type { Metadata } from 'next';
import FeaturesHero from '@/components/features/FeaturesHero';
import CertificateManagement from '@/components/features/CertificateManagement';
import TravelPlanning from '@/components/features/TravelPlanning';
import VerificationSystem from '@/components/features/VerificationSystem';
import FamilyManagement from '@/components/features/FamilyManagement';
import SecurityPrivacy from '@/components/features/SecurityPrivacy';

export const metadata: Metadata = {
  title: 'Features - Comprehensive Vaccination Management',
  description: 'Explore VaxCPass features: secure certificate storage, travel planning, verification system, family management, and enterprise-grade security.',
  keywords: ['vaccination features', 'certificate management', 'travel planning', 'health verification', 'family health management'],
};

export default function FeaturesPage() {
  return (
    <>
      <FeaturesHero />
      <CertificateManagement />
      <TravelPlanning />
      <VerificationSystem />
      <FamilyManagement />
      <SecurityPrivacy />
    </>
  );
}