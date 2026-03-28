import React from 'react';
import { Hero } from '../sections/home/Hero';
import { SocialProof } from '../sections/home/SocialProof';
import { Benefits } from '../sections/home/Benefits';
import { SpecialistPreview } from '../sections/home/SpecialistPreview';
import { MetricCallout } from '../sections/home/MetricCallout';
import { HomeCTA } from '../sections/home/HomeCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Benefits />
      <SpecialistPreview />
      <MetricCallout />
      <HomeCTA />
    </>
  );
}
