import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/portfolio/content-page";
import { portfolioHead } from "@/data/portfolio";
import { SkillsSection } from "@/components/portfolio/sections";
import { LearningSection } from "@/components/portfolio/sections";

export const Route = createFileRoute("/skills")({
  head: () =>
    portfolioHead(
      "Skills & Technologies | Latika Madankar",
      "Explore Latika’s programming, frontend, backend, database, AI/ML and software engineering skills.",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title={"My Engineering Toolkit"}
      subtitle={
        "Programming, product development and the computer science fundamentals behind my work."
      }
    >
      <SkillsSection />
      <LearningSection />
    </ContentPage>
  );
}
