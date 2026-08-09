import { useEffect, useState } from 'react';
import { getEmail, profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

/**
 * Assembled after mount so the address never sits in the served HTML.
 * Falls back to a working "contact" link if JS is unavailable.
 */
export function EmailLink({ className = '', showText = true }: { className?: string; showText?: boolean }) {
  const [email, setEmail] = useState<string | null>(null);
  useEffect(() => setEmail(getEmail()), []);

  if (!email) {
    return (
      <span className={className} aria-label="Email address loading">
        {showText ? 'Email' : null}
      </span>
    );
  }
  return (
    <a href={`mailto:${email}`} className={className}>
      {showText ? email : null}
    </a>
  );
}

export function ContactIcons({ className = '' }: { className?: string }) {
  const [email, setEmail] = useState<string | null>(null);
  useEffect(() => setEmail(getEmail()), []);

  const cls =
    'inline-flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-accent hover:text-accent';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a href={email ? `mailto:${email}` : '#contact'} className={cls} aria-label="Email Cian">
        <MailIcon />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className={cls} aria-label="LinkedIn profile">
        <LinkedInIcon />
      </a>
      <a href={profile.github} target="_blank" rel="noreferrer noopener" className={cls} aria-label="GitHub profile">
        <GitHubIcon />
      </a>
    </div>
  );
}
