import ServicesHero from "./ServicesHero.jsx";
import ResidentialConstruction from "./ResidentialConstruction.jsx";
import CommercialConstruction from "./CommercialConstruction.jsx";
import ApartmentProjects from "./ApartmentProjects.jsx";
import RenovationRedevelopment from "./RenovationRedevelopment.jsx";
import WhyPacificProjects from "./WhyPacificProjects.jsx";
import ServicesCTA from "./ServicesCTA.jsx";

export default function Services() {
  return (
    <main className="bg-[#0F0F0F] text-white">

      <ServicesHero />

      <ResidentialConstruction />

      <CommercialConstruction />

      <ApartmentProjects />

      <RenovationRedevelopment />

      <WhyPacificProjects />

      <ServicesCTA />

    </main>
  );
}