import React from 'react';
import { PlatformHero } from '../sections/platform/PlatformHero';
import { SpecialistGrid } from '../sections/platform/SpecialistGrid';
import { LearnStack } from '../sections/platform/LearnStack';
import { IntegrationsMarquee } from '../sections/platform/IntegrationsMarquee';
import { PlatformCTA } from '../sections/platform/PlatformCTA';

export default function Platform() {
  return (
    <>
      <PlatformHero />
      <SpecialistGrid />
      <LearnStack />
      <IntegrationsMarquee />
      <PlatformCTA />
    </>
  );
}
