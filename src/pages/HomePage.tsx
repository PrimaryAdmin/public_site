import Hero from '../components/sections/Hero';
import WhyOutbridge from '../components/sections/WhyOutbridge';
import ServicesOverview from '../components/sections/ServicesOverview';
import IndustriesGrid from '../components/sections/IndustriesGrid';
import TrackRecord from '../components/sections/TrackRecord';
import TargetAudience from '../components/sections/TargetAudience';
import CallToAction from '../components/sections/CallToAction';
import { useSeo } from '../hooks/useSeo';

export default function HomePage() {
  useSeo({
    title: 'Outbridge Global — Market Entry for Sustainable Technologies',
    description:
      'Outbridge Global helps sustainable technology companies enter international markets with practical guidance, hands-on project management, and strategic partnerships.',
  });

  return (
    <>
      <Hero />
      <WhyOutbridge />
      <ServicesOverview />
      <IndustriesGrid />
      <TrackRecord />
      <TargetAudience />
      <CallToAction />
    </>
  );
}
