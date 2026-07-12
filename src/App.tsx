import Header from './components/Header';
import HeroReveal from './components/HeroReveal';
import WhoWeAre from './components/WhoWeAre';
import EvolutionTimeline from './components/EvolutionTimeline';
import SolutionsGrid from './components/SolutionsGrid';
import ServiceJourney from './components/ServiceJourney';
import NationalReach from './components/NationalReach';
import StrategicPartners from './components/StrategicPartners';
import ProvenDelivery from './components/ProvenDelivery';
import TrainingSupport from './components/TrainingSupport';
import PurposeValues from './components/PurposeValues';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-navy-900 antialiased">
      <Header />
      <main>
        <HeroReveal />
        <WhoWeAre />
        <EvolutionTimeline />
        <SolutionsGrid />
        <ServiceJourney />
        <NationalReach />
        <StrategicPartners />
        <ProvenDelivery />
        <TrainingSupport />
        <PurposeValues />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
