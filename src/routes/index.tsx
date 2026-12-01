import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/portfolio/hero";
import { ProjectsSection } from "@/components/portfolio/projects";
import {
  AboutSection,
  SkillsSection,
  ExperienceSection,
  AchievementsSection,
  InterestsSection,
  ResumeSection,
  ContactSection,
} from "@/components/portfolio/sections";
import { portfolioHead } from "@/data/portfolio";
export const Route = createFileRoute("/")({
  head: () =>
    portfolioHead(
      "Latika Madankar | Software Engineer & AI/ML Developer",
      "Portfolio of Latika Madankar — Computer Science student building software, AI/ML, cybersecurity and full-stack applications.",
    ),
  component: Index,
});
function Index() {
  return (
    <main>
      <Hero />
      <ProjectsSection home />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <AchievementsSection />
      <InterestsSection />
      <ResumeSection />
      <ContactSection />
    </main>
  );
}
