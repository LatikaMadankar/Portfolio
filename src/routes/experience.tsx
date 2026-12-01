import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/portfolio/content-page";
import { portfolioHead } from "@/data/portfolio";
import { ExperienceSection } from "@/components/portfolio/sections";

export const Route = createFileRoute("/experience")({
  head: () =>
    portfolioHead(
      "Experience & Education | Latika Madankar",
      "Latika’s B.Tech journey at MIT ADT University, frontend internship and hands-on software engineering work.",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title={"Learning. Building. Growing."}
      subtitle={
        "My journey through computer science, practical development and technical challenges."
      }
    >
      <ExperienceSection />
    </ContentPage>
  );
}
