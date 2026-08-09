import { profile } from '../data/profile';
import { EmailLink } from './Contact';
import { SectionHeader } from './SectionHeader';

export function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="shell">
        <SectionHeader
          id="contact-title"
          kicker="Contact"
          title="Let's talk"
          lead={profile.availability}
        />

        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="kicker mb-2">Email</p>
            <EmailLink className="link-quiet break-all text-[0.95rem]" />
          </div>
          <div>
            <p className="kicker mb-2">LinkedIn</p>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="link-quiet text-[0.95rem]">
              /in/cianodonovan1
            </a>
          </div>
          <div>
            <p className="kicker mb-2">GitHub</p>
            <a href={profile.github} target="_blank" rel="noreferrer noopener" className="link-quiet text-[0.95rem]">
              {profile.github.replace('https://github.com/', '@')}
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.11em] text-muted/70">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.11em] text-muted/70">
            Built with React + Claude Code, deployed on Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
