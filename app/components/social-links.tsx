import { ArrowUpRight } from "lucide-react";

const profiles = [
  { label: "GitHub", href: "https://github.com/code-sharad" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sharad-bhadait/" },
  { label: "X", href: "https://x.com/BhadaitSharad" },
];

export default function SocialLinks({ label }: { label: string }) {
  return (
    <nav aria-label={label} className="social-links">
      {profiles.map(({ label: platform, href }) => (
        <a
          key={platform}
          className="m-link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${platform} (opens in a new tab)`}
          data-analytics-event="social_clicked"
          data-analytics-platform={platform.toLowerCase()}
          data-analytics-location={label}
        >
          {platform} <ArrowUpRight size={14} aria-hidden />
        </a>
      ))}
    </nav>
  );
}
