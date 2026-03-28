import React from 'react';
import { PricingHero } from '../sections/pricing/PricingHero';
import { PricingCards } from '../sections/pricing/PricingCards';
import { ComparisonTable } from '../sections/pricing/ComparisonTable';
import { Testimonials } from '../sections/pricing/Testimonials';
import { ROICalculator } from '../sections/pricing/ROICalculator';
import { FAQ } from '../sections/pricing/FAQ';
import { EnterpriseCTA } from '../sections/pricing/EnterpriseCTA';

export default function Pricing() {
  return (
    <>
      <PricingHero />
      <PricingCards />
      <ComparisonTable />
      <Testimonials />
      <ROICalculator />
      <FAQ />
      <EnterpriseCTA />
    </>
  );
}
