import type { ReactNode } from "react";
export function ContentPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="page-content">
      <div className="shell page-intro">
        <p className="eyebrow">Latika Madankar / Portfolio</p>
        <h1>
          {title}
          <span className="text-primary">.</span>
        </h1>
        <p>{subtitle}</p>
      </div>
      {children}
    </main>
  );
}
