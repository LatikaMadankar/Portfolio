import { useState, type FormEvent } from "react";
import {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  BrainCircuit,
  TerminalSquare,
  Layers,
  Sparkles,
  Check,
  Trophy,
  Cloud,
  ArrowUpRight,
  Download,
  Eye,
  Mail,
  Linkedin,
  Github,
  Send,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  profile,
  skillGroups,
  journey,
  achievements,
  certifications,
  learning,
  interests,
} from "@/data/portfolio";
import { validateContact, createContactDraft, MESSAGE_LIMIT } from "@/lib/contact";
import personalCollage from "@/assets/lavender.png";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">
          {title}
          <span className="text-primary">.</span>
        </h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}
export function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="shell editorial-about">
        <div><p className="eyebrow">The person behind the projects</p><h2 className="section-title">A little<br />about <em>me.</em></h2><p className="about-margin-note">Curiosity first.<br />Everything else follows.</p></div>
        <div className="prose-copy">
          <p className="about-lead">I’m a Computer Science Engineering student who learns best by building.</p>
          <p>I started with the basics of programming and gradually became interested in how software, AI, and intelligent systems can be turned into useful products.</p>
          <p>Most of what I know has come from experimenting, building projects, getting things wrong, fixing them, and trying again.</p>
          <p>Right now, I’m focused on becoming a stronger software engineer while exploring AI, full-stack development, cybersecurity, and problem solving.</p>
          <a href="/skills" className="section-link">A look at my toolkit <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </section>
  );
}
export function SkillsSection() {
  return <section className="section"><div className="shell"><SectionHeading eyebrow="My ever-growing toolkit" title="Tools I like working with" /><div className="skills-grid">{skillGroups.filter(group => group.name !== "Currently Exploring").map(group => <div className="skill-row" key={group.name}><h3>{group.name}</h3><p>{group.items.join(" · ")}</p></div>)}</div></div></section>;
}
export function ExperienceSection() {
  return (
    <section className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Learning by doing"
          title="My journey so far"
          subtitle="Not a straight line — just a lot of learning, experimenting, and showing up."
        />
        <div className="timeline">
          {journey.map((item) => (
            <article className="timeline-item" key={item.title}>
              <p className="timeline-year">{item.year}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 border-t border-border pt-7">
          <p className="eyebrow">Practical experience</p>
          <h3 className="font-display text-lg">Front-End Developer Intern</h3>
          <p className="mt-3 max-w-2xl text-xs leading-7 text-muted-foreground">
            Developed an Inventory Management System with responsive interfaces and backend
            integration using HTML, CSS, JavaScript, Node.js, Express.js and REST APIs.
          </p>
          <a
            href="https://latikamadankar.github.io/Inventory-Management-Project/"
            target="_blank"
            rel="noreferrer"
            className="section-link mt-4"
          >
            View inventory project <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
export function AchievementsSection() {
  const icons: Record<string, typeof Trophy> = { trophy: Trophy, cloud: Cloud, code: Code2 };
  return (
    <section className="section">
      <div className="shell">
        <SectionHeading eyebrow="Small wins, real progress" title="Some things I’m proud of" />
        <div className="achievement-grid">
          {achievements.map((item) => {
            const Icon = icons[item.icon] ?? Trophy;
            return (
              <article className="achievement" key={item.title}>
                <Icon />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="achievement-year">{item.year}</span>
              </article>
            );
          })}
        </div>
        <div className="certification-list">
          <h3>Certifications & Learning</h3>
          {certifications.map((item) => (
            <div className="certification-row" key={item.name}>
              <div>
                {item.name}
                <small>{item.issuer}</small>
              </div>
              <span className="pending-label">{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function LearningSection() {
  return (
    <section className="section">
      <div className="shell">
        <SectionHeading eyebrow="Never stop learning" title="Currently Learning" />
        <div className="learning-grid">
          {learning.map((item) => (
            <article className="learning-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ResumeSection() {
  return (
    <section className="section resume-band">
      <div className="shell resume-content">
        <div>
          <p className="eyebrow">The bigger picture</p>
          <h2>Want the full picture?</h2>
          <p>View my resume.</p>
        </div>
        <div>
          <div className="resume-actions">
            <Button asChild variant="outline" size="lg">
              <a href={profile.resume} target="_blank" rel="noreferrer">
                <Eye />
                View Resume
              </a>
            </Button>
            <Button asChild variant="hero" size="lg">
              <a
                href={profile.resume}
                download="Latika-Madankar-Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <Download />
                Download Resume
              </a>
            </Button>
          </div>
          <p className="resume-date">Last updated: {profile.resumeUpdated}</p>
        </div>
      </div>
    </section>
  );
}
export function ContactSection() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [feedback, setFeedback] = useState<{ message: string; error: boolean } | null>(null);
  function submit(event: FormEvent) {
    event.preventDefault();
    const error = validateContact(fields);
    if (error) {
      setFeedback({ message: error, error: true });
      return;
    }
    window.location.href = createContactDraft(fields);
    setFeedback({
      message: "Your email draft is ready. Send it from your email app to complete your message.",
      error: false,
    });
  }
  return (
    <section className="section">
      <div className="shell contact-grid">
        <div>
          <SectionHeading eyebrow="Have something in mind?" title="Let’s talk" />
          <p className="prose-copy">
            Whether it’s an internship opportunity, a project idea, or just a conversation about technology — feel free to reach out.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`} className="contact-link">
              <Mail />
              {profile.email}
              <ArrowUpRight size={12} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link">
              <Linkedin />
              LinkedIn
              <ArrowUpRight size={12} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link">
              <Github />
              github.com/{profile.githubUsername}
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
        <details className="contact-draft"><summary>Or write a note <ArrowUpRight size={15} /></summary><form className="contact-form" onSubmit={submit} noValidate>
          <div className="form-row">
            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <Input
                id="contact-name"
                name="name"
                autoComplete="name"
                placeholder="Alex Smith"
                required
                maxLength={100}
                value={fields.name}
                onChange={(event) => {
                  setFields({ ...fields, name: event.target.value });
                  setFeedback(null);
                }}
              />
            </div>
            <div className="field">
              <label htmlFor="contact-email">Email address</label>
              <Input
                id="contact-email"
                name="email"
                autoComplete="email"
                type="email"
                placeholder="alex@company.com"
                required
                value={fields.email}
                onChange={(event) => {
                  setFields({ ...fields, email: event.target.value });
                  setFeedback(null);
                }}
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="contact-message">Your message</label>
            <Textarea
              id="contact-message"
              name="message"
              placeholder="Let’s talk about your next project…"
              required
              maxLength={MESSAGE_LIMIT}
              value={fields.message}
              onChange={(event) => {
                setFields({ ...fields, message: event.target.value });
                setFeedback(null);
              }}
            />
          </div>
          <div className="form-footer">
            <span className="char-count">
              {fields.message.length} / {MESSAGE_LIMIT}
            </span>
            <Button type="submit" variant="hero">
              Prepare email <Send size={14} />
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground">
            Delivered through your email app, not stored on this website.
          </p>
          {feedback && (
            <p
              className={`form-feedback ${feedback.error ? "form-error" : "form-success"}`}
              role={feedback.error ? "alert" : "status"}
            >
              {feedback.message}
            </p>
          )}
        </form></details>
      </div>
    </section>
  );
}

export function InterestsSection() {
  return (
    <section className="section interests-section">
      <div className="shell interests-layout">
        <div className="interests-copy">
          <p className="eyebrow">Away from the keyboard</p>
          <h2 className="section-title">When I’m not <em>coding…</em></h2>
          <div className="interest-line">
            {interests.map((interest, index) => (
              <span key={interest}><small>0{index + 1}</small>{interest}</span>
            ))}
          </div>
          <p className="interest-note">A little curiosity goes a long way. In code, and outside it.</p>
        </div>
        <img
          className="interests-artwork"
          src={personalCollage}
          alt="Lavender flower and vintage camera paper collage"
          loading="lazy"
        />
      </div>
    </section>
  );
}
