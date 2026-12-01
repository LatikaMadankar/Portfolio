import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/portfolio/content-page";
import { portfolioHead } from "@/data/portfolio";
import { ProjectsSection } from "@/components/portfolio/projects";

export const Route = createFileRoute("/projects")({
  head: () =>
    portfolioHead(
      "Software, AI & Security Projects | Latika Madankar",
      "Explore Latika’s vulnerability detector, Tongue Twister, Lexo AI Chatbot, AI Compiler and CloudSentinel.",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title={"Things I’ve built"}
      subtitle={
        "A few projects I’ve worked on while learning, experimenting, and trying to solve interesting problems."
      }
    >
      <ProjectsSection />
    </ContentPage>
  );
}
