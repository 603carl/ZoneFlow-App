import type { Metadata } from 'next';
import GetStartedHero from '@/components/get-started/GetStartedHero';
import GetStartedSteps from '@/components/get-started/GetStartedSteps';
import GetStartedCTA from '@/components/get-started/GetStartedCTA';

export const metadata: Metadata = {
  title: 'Get Started - Begin Your VaxCPass Journey',
  description: 'Start your free trial today and experience secure vaccination management. Quick setup, no credit card required.',
  keywords: ['get started', 'free trial', 'vaccination app signup', 'health management onboarding'],
};

export default function GetStartedPage() {
  return (
    <>
      <GetStartedHero />
      <GetStartedSteps />
      <GetStartedCTA />
    </>
  );
}