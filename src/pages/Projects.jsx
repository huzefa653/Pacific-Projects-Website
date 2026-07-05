import ProjectsHero from "../components/ProjectsHero";
import FeaturedProjects from "../components/FeaturedProjects";
import LuxuryGallery from "../components/LuxuryResidences";
import ProjectStats from "../components/ProjectStats";
import ProjectsCTA from "../components/ProjectsCTA";

export default function Projects() {
  return (
    <>
      <ProjectsHero />

      <FeaturedProjects />

      <LuxuryGallery />

      <ProjectStats />

      <ProjectsCTA />
    </>
  );
}