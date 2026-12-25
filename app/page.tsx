import { Hero } from "@/components/portfolio/Hero";
import {
  AwardsSection,
  EducationSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
} from "@/components/portfolio/sections";
import { getFeaturedProjects, loadResumeData } from "@/lib/profile";

const sections = ["Projects", "Experience", "Skills", "Education", "Awards"];

function Navigation() {
  return (
    <nav aria-label="Portfolio">
      {sections.map((title) => (
        <a key={title} href={`#${title.toLowerCase()}`}>{title}</a>
      ))}
    </nav>
  );
}

export default function Page() {
  const data = loadResumeData();
  const { contact, homepage, education, experience, projects, skills, awards } = data;
  const featured = getFeaturedProjects(data);
  const initials = contact.name.split(/\s+/).map((part) => part[0]).join("");
  const wordmark = <span className="wordmark">{initials}<span>.</span></span>;

  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="masthead">
        {wordmark}
        <Navigation />
        <details className="mobile-menu">
          <summary>Menu</summary>
          <Navigation />
        </details>
      </header>
      <main id="main">
        <Hero contact={contact} homepage={homepage} />
        <ProjectsSection
          featured={featured}
          other={projects.filter((project) => !featured.includes(project))}
          githubProfileUrl={contact.github.url}
        />
        <ExperienceSection experience={experience} />
        <div className="background-grid">
          <SkillsSection skills={skills} />
          <EducationSection education={education} />
        </div>
        <AwardsSection awards={awards} />
      </main>
      <footer>
        {wordmark}
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
