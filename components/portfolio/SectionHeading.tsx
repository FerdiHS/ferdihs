import { ArrowUpRightIcon } from "@/components/portfolio/icons";
import type { Link } from "@/lib/profile";

export function SectionHeading({ title, action }: { title: string; action?: Link }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {action && (
        <a href={action.url} target="_blank" rel="noopener noreferrer">
          {action.label}
          <ArrowUpRightIcon />
        </a>
      )}
    </div>
  );
}
