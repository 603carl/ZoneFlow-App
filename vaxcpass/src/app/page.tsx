import { Hero } from "@/components/sections/hero";
import { KeyFeatures, HowItWorks } from "@/components/sections/features";
import { SocialProof } from "@/components/sections/social-proof";

export default function Home() {
  return (
    <>
      <Hero />
      <KeyFeatures />
      <SocialProof />
      <HowItWorks />
    </>
  );
}
