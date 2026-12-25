import assert from "node:assert/strict";
import test from "node:test";

import {
  getFeaturedProjects,
  type Project,
  type ResumeData,
} from "../lib/profile";

const makeProject = (name: string): Project => ({
  name,
  stack: `${name} stack`,
  bullets: [`${name} bullet`],
});

const makeResumeData = (overrides: Partial<ResumeData> = {}): ResumeData => ({
  contact: {
    name: "Test User",
    linkedin: { label: "linkedin", url: "https://example.com/linkedin" },
    github: { label: "github", url: "https://example.com/github" },
  },
  education: {
    institution: "National University of Singapore",
    degree: "B.Comp in Computer Science; Second Major in Mathematics",
    relevantCourses: [],
  },
  experience: [],
  projects: [],
  skills: {
    programmingLanguages: ["Go", "TypeScript", "Python"],
    frameworks: [],
  },
  awards: [
    {
      text: "Rated 1808 in",
      link: { label: "Codeforces", url: "https://codeforces.com/profile/FerdiHS" },
      suffix: "(Top 2.5% in Indonesia)",
    },
  ],
  ...overrides,
});

test("getFeaturedProjects validates configured projects and falls back only when empty", () => {
  const projects = [makeProject("Octostate"), makeProject("Artium"), makeProject("Footycouch")];
  const data = makeResumeData({
    projects,
    homepage: { featuredProjects: ["Artium", "Octostate"] },
  });

  assert.deepEqual(
    getFeaturedProjects(data).map((project) => project.name),
    ["Artium", "Octostate"],
  );

  assert.deepEqual(
    getFeaturedProjects(
      makeResumeData({
        projects,
        homepage: { featuredProjects: [] },
      }),
    ).map((project) => project.name),
    ["Octostate", "Artium"],
  );

  assert.throws(
    () =>
      getFeaturedProjects(
        makeResumeData({
          projects,
          homepage: { featuredProjects: ["OctoState"] },
        }),
      ),
    /Unknown featured project: OctoState/,
  );
});
