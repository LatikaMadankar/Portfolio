import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/portfolio/content-page";
import { portfolioHead } from "@/data/portfolio";
import { ResumeSection } from "@/components/portfolio/sections";

export const Route = createFileRoute("/resume")({
  head: () =>
    portfolioHead(
      "View & Download Resume | Latika Madankar",
      "Read and download Latika Madankar’s resume for software engineering and AI/ML internship opportunities.",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title={"A Little More About My Work"}
      subtitle={"Education, technical skills and project experience — all in one place."}
    >
      <ResumeSection />
    </ContentPage>
  );
}
