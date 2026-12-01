import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/portfolio/content-page";
import { portfolioHead } from "@/data/portfolio";
import { AchievementsSection } from "@/components/portfolio/sections";

export const Route = createFileRoute("/achievements")({
  head: () =>
    portfolioHead(
      "Achievements & Certifications | Latika Madankar",
      "Explore Latika’s hackathon progress, Google Cloud Arcade participation and verified certifications.",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title={"Milestones That Matter"}
      subtitle={"Technical challenges, cloud learning and a growing record of progress."}
    >
      <AchievementsSection />
    </ContentPage>
  );
}
