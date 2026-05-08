import Hero from "../components/Hero";
import Services from "../pages/Services";
import MapSection from "../components/MapSection";
import Stats from "../components/Stats";
import CTA from "../components/CTA";

function Home() {
  return (
    <div className="pt-20 px-6">
      <Hero />
      <Services />
      <Stats />
      <MapSection />
      <CTA />
    </div>
  );
}

export default Home;