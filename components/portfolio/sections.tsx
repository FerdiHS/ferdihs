import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/portfolio/icons";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import type { Award, Education, Experience, Project, Skills } from "@/lib/profile";
import { formatPeriod, getSkillGroups } from "@/lib/profile";

// Keep quantified outcomes scannable without embedding markup in profile.json.
const metric = /(\d+(?:\.\d+)?(?:% CAGR|%|\+))/;

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="bullets">
      {items.map((item) => (
        <li key={item}>
          {item.split(metric).map((part, index) =>
            index % 2 ? <strong key={index}>{part}</strong> : part
          )}
        </li>
      ))}
    </ul>
  );
}

export function ExperienceSection({ experience }: { experience: Experience[] }) {
  return (
    <section id="experience">
      <SectionHeading title="Experience" />
      {experience.map((role) => (
        <article key={`${role.company}-${role.role}`} className="role">
          <div>
            <h3>{role.company}</h3>
            <p className="position">{role.role}</p>
            <p className="period">{formatPeriod(role.start, role.end, role.current)}</p>
          </div>
          <Bullets items={role.bullets} />
        </article>
      ))}
    </section>
  );
}

function ProjectEntry({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { name, stack, start, end, current, links, cover, bullets } = project;
  const [summary, ...details] = bullets;
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const primary = links?.[0];
  const artwork = featured && cover && (
    <Image src={cover} width={1200} height={600} alt="" />
  );

  return (
    <article id={id} className={featured ? "feature" : "project-row"}>
      {artwork && (primary ? (
        <a
          className="cover"
          href={primary.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} — ${primary.label}`}
        >
          {artwork}
        </a>
      ) : (
        <div className="cover">{artwork}</div>
      ))}
      <h3>{name}</h3>
      <p className="period">{formatPeriod(start, end, current)}</p>
      <p className="description">{summary}</p>
      <p className="stack">
        {stack.split(", ").map((tool) => tool.replaceAll(" ", "\u00a0")).join(", ")}
      </p>
      {links?.length ? (
        <div className="project-links">
          {links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
              {link.label}<span className="sr-only"> for {name}</span>
              <ArrowUpRightIcon />
            </a>
          ))}
        </div>
      ) : null}
      {details.length > 0 && (
        <details>
          <summary>Technical details<span className="sr-only"> for {name}</span></summary>
          <Bullets items={details} />
        </details>
      )}
    </article>
  );
}

type ProjectsSectionProps = {
  featured: Project[];
  other: Project[];
  githubProfileUrl: string;
};

export function ProjectsSection({ featured, other, githubProfileUrl }: ProjectsSectionProps) {
  return (
    <section id="projects">
      <SectionHeading
        title="Selected projects"
        action={{ label: "More on GitHub", url: githubProfileUrl }}
      />
      <div className="featured">
        {featured.map((project) => (
          <ProjectEntry key={project.name} project={project} featured />
        ))}
      </div>
      {other.map((project) => (
        <ProjectEntry key={project.name} project={project} />
      ))}
    </section>
  );
}

export function SkillsSection({ skills }: { skills: Skills }) {
  return (
    <section id="skills">
      <SectionHeading title="Skills" />
      <dl>
        {getSkillGroups(skills).map((group) => (
          <div key={group.label}>
            <dt>{group.label}</dt>
            <dd>{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function EducationSection({ education }: { education: Education }) {
  return (
    <section id="education">
      <SectionHeading title="Education" />
      <h3>{education.institution}</h3>
      <p className="position">{education.degree}</p>
      <p className="period">{formatPeriod(education.start, education.end)}</p>
      <p className="courses"><strong>Coursework</strong> {education.relevantCourses.join(", ")}</p>
    </section>
  );
}

export function AwardsSection({ awards }: { awards: Award[] }) {
  return (
    <section id="awards">
      <SectionHeading title="Awards" />
      <ul>
        {awards.map((award) => (
          <li key={`${award.text}-${award.time}`}>
            <p>
              {award.text}
              {award.link && (
                <>
                  {" "}
                  <a href={award.link.url} target="_blank" rel="noopener noreferrer">
                    {award.link.label}
                    <ArrowUpRightIcon />
                  </a>
                </>
              )}
              {award.suffix && <span> {award.suffix}</span>}
            </p>
            {(award.location || award.time) && (
              <p className="period">{[award.location, award.time].filter(Boolean).join(" · ")}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
