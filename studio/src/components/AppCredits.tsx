import { Fragment } from 'react';

import { LEGAL_LINKS } from '../lib/brand';
import { cn } from '../lib/utils';

/**
 * The shared footer of every Studio surface: repository, design credit, and
 * the company's legal pages. Rendered on the intro, the chooser, both editors
 * (inside the step panel), the image studio and the library, so the imprint is
 * reachable from every public page.
 */
export default function AppCredits({ className }: { className?: string }) {
  return (
    <footer
      aria-label="Credits and legal"
      className={cn(
        'mt-2 flex shrink-0 flex-wrap items-center gap-x-1 gap-y-0.5 border-t py-3 font-mono text-[0.5625rem] leading-snug text-muted-foreground [&_a]:text-inherit [&_a]:decoration-transparent hover:[&_a]:text-foreground hover:[&_a]:decoration-current',
        className,
      )}
    >
      <a href="https://github.com/NamcheAI/brand-studio" target="_blank" rel="noreferrer">
        GitHub
      </a>
      <span aria-hidden="true">|</span>
      <span>
        Original Studio by{' '}
        <a href="https://github.com/fizzybubbele" target="_blank" rel="noreferrer">
          Michael Marte
        </a>{' '}
        /{' '}
        <a href="https://ruhmetc.com/" target="_blank" rel="noreferrer">
          Ruhm etc.
        </a>
      </span>
      {LEGAL_LINKS.map((link) => (
        <Fragment key={link.href}>
          <span aria-hidden="true">|</span>
          <a href={link.href} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        </Fragment>
      ))}
    </footer>
  );
}
