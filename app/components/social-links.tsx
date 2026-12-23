import { ArrowUpRight } from "lucide-react";
import { TrackedAnchor } from "./tracked-link";

const profiles = [
  { label: "GitHub", href: "https://github.com/code-sharad" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sharad-bhadait/" },
  { label: "X", href: "https://x.com/BhadaitSharad" },
];

export default function SocialLinks({ label }: { label: string }) {
  return (
    <nav aria-label={label} className="social-links">
      {profiles.map(({ label: platform, href }) => (
        <TrackedAnchor
          key={platform}
          className="m-link"
          href={href}
          event="social_link_clicked"
          properties={{ platform, location: label }}
        >
          {platform} <ArrowUpRight size={14} aria-hidden />
        </TrackedAnchor>
      ))}
    </nav>
  );
}
