
import { Code2, BriefcaseBusiness, Mail } from "lucide-react";
import { sivaverse } from "../../config/sivaverse";

export default function SocialRail() {
  const socials = [
    {
      name: "LinkedIn",
      icon: BriefcaseBusiness,
      href: sivaverse.links.linkedin,
    },
    {
      name: "GitHub",
      icon: Code2,
      href: sivaverse.links.github,
    },
    {
      name: "Email",
      icon: Mail,
      href: `mailto:${sivaverse.links.email}`,
    },
  ];

  return (
    <aside className="social-rail" aria-label="Social links">
      <span className="social-rail-line" aria-hidden="true" />

      {socials.map(({ name, icon: Icon, href }) => (
        <a
          key={name}
          href={href}
          className="social-link"
          target={name === "Email" ? undefined : "_blank"}
          rel={name === "Email" ? undefined : "noopener noreferrer"}
          aria-label={name}
        >
          <Icon size={24} strokeWidth={1.7} />
          <span className="social-tooltip">{name}</span>
        </a>
      ))}

      <span className="social-rail-line" aria-hidden="true" />
    </aside>
  );
}
