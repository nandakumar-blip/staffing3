import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import FeaturedJobs from '@/components/sections/FeaturedJobs';
import HowItWorks from '@/components/sections/HowItWorks';
import Industries from '@/components/sections/Industries';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedJobs />
      <HowItWorks />
      <Industries />
      <Testimonials />
      <CTA />
    </>
  );
}
