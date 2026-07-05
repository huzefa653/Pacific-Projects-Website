import HighlightsHero from "../components/HighlightsHero";
import Achievements from "../components/Achievements";
import WhyChooseHighlights from "../components/WhyChooseHighlights";
import HighlightsCTA from "../components/HighlightsCTA";

export default function Highlights() {
  return (
    <main className="bg-[#0F0F0F] text-white">
      <HighlightsHero />
      <Achievements />
      <WhyChooseHighlights />
      <HighlightsCTA />
    </main>
  );
}