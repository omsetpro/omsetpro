import type { ReactNode } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

type LegalSectionLink = {
  href: `#${string}`;
  label: string;
};

type LegalPageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  sections: LegalSectionLink[];
  children: ReactNode;
};

export function LegalPageShell({
  eyebrow,
  title,
  description,
  sections,
  children,
}: LegalPageShellProps) {
  return (
    <div className="app-frame legal-frame">
      <SiteHeader actions={null} />
      <main className="legal-main">
        <div className="site-shell legal-shell">
          <nav className="legal-route-nav" aria-label="Legal pages">
            <Link href="/">Overview</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>

          <article className="legal-document">
            <header className="legal-hero">
              <p className="eyebrow">{eyebrow}</p>
              <h1>{title}</h1>
              <p className="legal-updated">Last updated: September 28, 2026</p>
              <p className="legal-intro">{description}</p>
            </header>

            <div className="legal-layout">
              <aside className="legal-toc" aria-labelledby="legal-contents-title">
                <p id="legal-contents-title">On this page</p>
                <ol>
                  {sections.map((section) => (
                    <li key={section.href}>
                      <a href={section.href}>{section.label}</a>
                    </li>
                  ))}
                </ol>
              </aside>

              <div className="legal-content">{children}</div>
            </div>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
