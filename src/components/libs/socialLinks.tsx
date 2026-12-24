import { SOCIAL_LINKS } from "@/content";
import { ICONS } from "@/content/icon-map";

export default function SocialLinks({ className = "" }: { className?: string }): React.ReactElement {
  return (
    <ul className={`-ms-2.5 flex flex-wrap ${className}`}>
      {Object.values(SOCIAL_LINKS).map(({ label, icon, link }) => {
        const Icon = ICONS[icon];
        return (
          <li key={label}>
            <a
              href={link}
              aria-label={`Ali Reza on ${label}`}
              className="grid size-11 place-items-center text-on-field-muted transition-colors hover:text-pyrite"
            >
              <Icon size={22} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
