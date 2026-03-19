'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/landing/HeroSection';
import { StatsBanner } from '@/components/landing/StatsBanner';
import { SignalSources } from '@/components/landing/SignalSources';
import { FeaturesGrid } from '@/components/landing/FeaturesGrid';
import { HowItWorks } from '@/components/landing/HowItWorks';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsBanner />
        <SignalSources />
        <FeaturesGrid />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
