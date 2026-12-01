import { useEffect, useState } from "react";
import { Github, ArrowUpRight, Star, GitFork, GitCommitHorizontal, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "./sections";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
};
type Activity = { id: string; type: string; repo: { name: string }; created_at: string };
type GitHubData = {
  repositories: Repo[];
  events: Activity[];
  publicRepos: number;
  followers: number;
};
export function GitHubSection() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    const headers = { Accept: "application/vnd.github+json" };
    async function load() {
      try {
        const base = `https://api.github.com/users/${profile.githubUsername}`;
        const [userResponse, repoResponse, eventResponse] = await Promise.all([
          fetch(base, { signal: controller.signal, headers }),
          fetch(`${base}/repos?sort=updated&per_page=6`, { signal: controller.signal, headers }),
          fetch(`${base}/events/public?per_page=4`, { signal: controller.signal, headers }),
        ]);
        if (!userResponse.ok || !repoResponse.ok) throw new Error("GitHub is unavailable");
        const user = (await userResponse.json()) as { public_repos: number; followers: number };
        const repositories = (await repoResponse.json()) as Repo[];
        const events = eventResponse.ok ? ((await eventResponse.json()) as Activity[]) : [];
        if (!controller.signal.aborted)
          setData({
            repositories,
            events,
            publicRepos: user.public_repos,
            followers: user.followers,
          });
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [attempt]);
  return (
    <section className="section">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Code, out in the open</p>
            <h2 className="section-title">
              Building in Public<span className="text-primary">.</span>
            </h2>
            <p className="section-subtitle">
              Experiments, projects, and a record of what I’m learning.
            </p>
          </div>
          <a href={profile.github} target="_blank" rel="noreferrer" className="section-link">
            View GitHub <ArrowUpRight size={13} />
          </a>
        </div>
        <div className="github-profile">
          <div className="github-avatar">
            <Github size={25} />
          </div>
          <div>
            <h3>{profile.githubUsername}</h3>
            <p>github.com/{profile.githubUsername}</p>
          </div>
          {data && (
            <div className="github-summary">
              <span>{data.publicRepos} repositories</span>
              <span>{data.followers} followers</span>
            </div>
          )}
        </div>
        {error ? (
          <div className="github-empty flex items-center justify-between gap-4">
            <p>Live GitHub activity is temporarily unavailable. The profile is still open.</p>
            <Button variant="outline" size="sm" onClick={() => setAttempt(attempt + 1)}>
              <RefreshCw size={12} />
              Retry
            </Button>
          </div>
        ) : !data ? (
          <p className="github-empty" role="status">
            Loading public repositories…
          </p>
        ) : (
          <>
            <div className="repo-grid">
              {data.repositories.map((repo) => (
                <a
                  className="repo"
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <h3 className="flex items-start justify-between gap-3">
                    <span>{repo.name}</span>
                    <ArrowUpRight size={13} className="shrink-0" />
                  </h3>
                  <p>{repo.description || "A public project from my GitHub workspace."}</p>
                  <div className="repo-bottom">
                    {repo.language && (
                      <span>
                        <span className="status-dot" />
                        {repo.language}
                      </span>
                    )}
                    <span>
                      <Star size={10} />
                      {repo.stargazers_count}
                    </span>
                    <span>
                      <GitFork size={10} />
                      {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
            {data.events.length > 0 && (
              <div className="activity-list">
                <p className="mb-3 flex items-center gap-2 text-foreground">
                  <GitCommitHorizontal size={13} />
                  Recent public activity
                </p>
                {data.events.map((event) => (
                  <p key={event.id}>
                    {event.type
                      .replace(/Event$/, "")
                      .replace(/([A-Z])/g, " $1")
                      .trim()}{" "}
                    ·{" "}
                    <a
                      href={`https://github.com/${event.repo.name}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {event.repo.name}
                    </a>{" "}
                    · {new Date(event.created_at).toISOString().slice(0, 10)}
                  </p>
                ))}
              </div>
            )}
            {data.repositories.length === 0 && (
              <p className="github-empty">No public repositories are currently available.</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
