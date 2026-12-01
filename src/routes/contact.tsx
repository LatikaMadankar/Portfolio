import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/portfolio/content-page";
import { portfolioHead } from "@/data/portfolio";
import { ContactSection } from "@/components/portfolio/sections";

export const Route = createFileRoute("/contact")({
  head: () =>
    portfolioHead(
      "Contact Latika Madankar | Software Engineering Opportunities",
      "Contact Latika about software engineering internships, collaborations and technical projects.",
    ),
  component: Page,
});
function Page() {
  return (
    <ContentPage
      title={"Let’s Start a Conversation"}
      subtitle={
        "Open to software engineering internships, interesting projects and ideas worth building."
      }
    >
      <ContactSection />
    </ContentPage>
  );
}
