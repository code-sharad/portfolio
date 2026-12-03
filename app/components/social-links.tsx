import { ArrowUpRight } from "lucide-react";

const profiles = [
  { label: "GitHub", href: "https://github.com/code-sharad" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sharad-bhadait/" },
  { label: "X", href: "https://x.com/BhadaitSharad" },
];

export default function SocialLinks({ label }: { label: string }) {
  return (
    <nav aria-label={label} className="social-links">
      {profiles.map(({ label, href }) => (
        <a key={label} className="m-link" href={href}>
          {label} <ArrowUpRight size={14} aria-hidden />
        </a>
      ))}
    </nav>
  );
}
