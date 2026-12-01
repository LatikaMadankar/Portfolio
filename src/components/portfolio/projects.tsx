import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, ExternalLink, AudioLines, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { getFeaturedProjects, getSupportingProjects, type Project } from "@/data/portfolio";

export function ProjectVisual({ project }: { project: Project }) {
  return <div className={`project-visual visual-${project.id}`}>
    {project.image ? <img src={project.image} alt={`${project.name} ${project.imageKind === "screenshot" ? "live application screenshot" : "conceptual interface preview"}`} loading="lazy" width={1366} height={768} /> : project.visual === "speech" ? <div className="speech-concept"><span className="speech-wordmark"><AudioLines size={23} /> TongueTwist</span><small>A little wordplay. A lot of practice.</small><h4>Twist your tongue.<br /><em>Find your flow.</em></h4><div className="waveform">{Array.from({ length: 28 }, (_, i) => <i key={i} />)}</div><p>Speak. Practice. Improve.</p><span className="concept-language">English · Hindi · Marathi</span></div> : <div className="simple-project-art"><Sparkles size={36} /><h4>{project.name}</h4></div>}
    <span className="preview-label">{project.imageKind === "screenshot" ? "Live application" : "Interface concept"}</span>
  </div>;
}
function ProjectLinks({ project }: { project: Project }) {
  return <>{project.github && <Button asChild variant="link" className="project-text-link"><a href={project.github} target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight /></a></Button>}{project.demo && <Button asChild variant="link" className="project-text-link"><a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink /> Live demo <ArrowUpRight /></a></Button>}</>;
}
export function ProjectsSection({ home = false }: { home?: boolean }) {
  const [selected, setSelected] = useState<Project | null>(null);
  return <section className="section work-section" id="selected-work" aria-labelledby="projects-title">
    <div className="shell">
      {home && <div className="section-heading"><div><p className="eyebrow">Made with curiosity</p><h2 className="section-title" id="projects-title">Things I’ve <em>built.</em></h2><p className="section-subtitle">A few projects I’ve worked on while learning, experimenting,<br className="desktop-break" /> and trying to solve interesting problems.</p></div><Link to="/projects" className="section-link">All my work <ArrowUpRight size={15} /></Link></div>}
      <div className="featured-projects">
        {getFeaturedProjects().map((project, index) => <article className="project-showcase" key={project.id}>
          <Button variant="ghost" className="project-image-button" onClick={() => setSelected(project)} aria-label={`Open ${project.name} project story`}><ProjectVisual project={project} /></Button>
          <div className="project-story"><div className="project-kicker"><span className="project-number">0{index + 1}</span><span>{project.category}</span></div><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="tech-row">{project.technologies.map(tech => <span className="tech-chip" key={tech}>{tech}</span>)}</div><div className="project-actions"><Button variant="link" onClick={() => setSelected(project)} aria-label={`View ${project.name} case study`}>Case study <ArrowRight /></Button><ProjectLinks project={project} /></div></div>
        </article>)}
      </div>
      <div className="more-work"><div className="more-work-heading"><h3>More things I’ve worked on.</h3><p>Other ideas, experiments, and rabbit holes.</p></div><div className="supporting-projects">{getSupportingProjects().map(project => <article className="supporting-project" key={project.id}><p className="eyebrow">{project.category}</p><h4>{project.name}</h4><p>{project.description}</p><div className="project-actions"><Button variant="link" onClick={() => setSelected(project)} aria-label={`View ${project.name} case study`}>View project <ArrowUpRight /></Button><ProjectLinks project={project} /></div></article>)}</div></div>
      <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
        {selected && <DialogContent className="case-study"><DialogHeader><p className="eyebrow">A project story / {selected.category}</p><DialogTitle className="case-title">{selected.name}</DialogTitle><DialogDescription>{selected.description}</DialogDescription></DialogHeader><ProjectVisual project={selected} />{selected.note && <p className="case-note">{selected.note}</p>}<div className="case-study-grid"><div><h3>01 — Overview</h3><p>{selected.description}</p></div><div><h3>02 — Why I built it</h3><p>{selected.problem}</p></div><div><h3>03 — How it works</h3><p>{selected.approach}</p><p className="architecture-flow">{selected.architecture}</p></div><div><h3>04 — What I used</h3><p>{selected.technologies.join(" · ")}</p><ul>{selected.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div><div><h3>05 — Challenges</h3><p>{selected.considerations}</p></div><div><h3>06 — What I learned</h3><p>{selected.learning}</p></div><div><h3>07 — Links</h3><div className="case-links"><ProjectLinks project={selected} />{!selected.github && <span className="unavailable-link">Repository not yet linked</span>}{!selected.demo && <span className="unavailable-link">No public demo linked</span>}</div></div></div></DialogContent>}
      </Dialog>
    </div>
  </section>;
}
