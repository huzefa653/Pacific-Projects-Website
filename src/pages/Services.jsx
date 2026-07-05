import ServicesHero from "../components/ServicesHero";
import ResidentialConstruction from "../components/ResidentialConstruction";
import CommercialConstruction from "../components/CommercialConstruction";
import ApartmentProjects from "../components/ApartmentProjects";
import RenovationRedevelopment from "../components/RenovationRedevelopment";
import InteriorFinishing from "../components/InteriorFinishing";
import WhyPacificProjects from "../components/WhyPacificProjects";
import ServicesCTA from "../components/ServicesCTA";

export default function Services() {
  return (
    <main className="bg-[#0F0F0F] text-white overflow-hidden">

      <ServicesHero />

      <ResidentialConstruction />

      <CommercialConstruction />

      <ApartmentProjects />

      <RenovationRedevelopment />

      <InteriorFinishing />

      <WhyPacificProjects />

      <ServicesCTA />

    </main>
  );
}