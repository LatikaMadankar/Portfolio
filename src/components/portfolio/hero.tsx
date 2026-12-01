import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/portrait.jpeg";

export function Hero() {
  return (
    <section className="personal-hero" aria-labelledby="hero-title">
      <div className="shell hero-content">
        <div className="hero-portrait-frame">
          <img className="hero-portrait" src={portrait} alt="Latika Madankar" fetchPriority="high" />
        </div>
        <p className="personal-status"><span className="status-dot" /> Currently building & learning</p>
        <h1 id="hero-title">Hi, I’m <em>Latika.</em></h1>
        <p className="hero-statement">I build things, break things,<br className="desktop-break" /> learn how they work,<br className="desktop-break" /> and build them <em>better.</em></p>
        <p className="hero-description">I’m a Computer Science Engineering student exploring software development, AI/ML, and cybersecurity. I enjoy turning ideas into practical projects and learning through building.</p>
        <div className="hero-buttons">
          <Button asChild variant="hero" size="lg"><Link to="/projects">View my work <ArrowUpRight /></Link></Button>
          <Button asChild variant="outline" size="lg"><Link to="/contact">Let’s connect <ArrowUpRight /></Link></Button>
        </div>
        <p className="hero-location">Based in India <span>·</span> Computer Science student</p>
      </div>
      <div className="shell hero-footnote"><span>Currently into <b>DSA · AI · Building projects · Photography · Cars</b></span><a href="#selected-work" aria-label="Explore selected work"><ArrowDown size={17} /></a></div>
    </section>
  );
}
