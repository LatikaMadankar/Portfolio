import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/portfolio/content-page";
import { portfolioHead } from "@/data/portfolio";
import { AboutSection } from "@/components/portfolio/sections";
import { LearningSection } from "@/components/portfolio/sections";

export const Route = createFileRoute("/about")({
  head: () =>
    portfolioHead(
      "About Latika Madankar | Developer Portfolio",
      "Meet Latika Madankar, a Computer Science student learning by building software, AI and security projects.",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title={"About Latika"}
      subtitle={"A builder’s mindset, technical curiosity and the person beyond the code."}
    >
      <AboutSection />
      <LearningSection />
    </ContentPage>
  );
}
