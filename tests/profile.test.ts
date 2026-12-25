import assert from "node:assert/strict";
import test from "node:test";

import {
  formatPeriod,
  getFeaturedProjects,
  getSkillGroups,
  loadResumeData,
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

test("formatPeriod distinguishes current, missing and historical dates", () => {
  assert.equal(formatPeriod(undefined, undefined, true), "now");
  assert.equal(formatPeriod("May 2026", undefined, true), "May 2026 – now");
  assert.equal(formatPeriod(), "");
  assert.equal(formatPeriod(undefined, "Jun 2022"), "Jun 2022");
  assert.equal(formatPeriod("Jun 2022", "Jun 2022"), "Jun 2022");
  assert.equal(formatPeriod("Jun 2025", "Aug 2025"), "Jun 2025 – Aug 2025");
});

test("skills prefer usable groups and fall back to the legacy lists", () => {
  const legacy = { programmingLanguages: [" Go "], frameworks: ["React"] };
  const blank = { label: "Unused", items: [" "] };
  const group = { label: " Tools ", items: [" Git ", ""] };

  assert.deepEqual(getSkillGroups({ ...legacy, groups: [blank, group] }), [
    { label: "Tools", items: ["Git"] },
  ]);
  assert.deepEqual(getSkillGroups({ ...legacy, groups: [blank] }), [
    { label: "Programming Languages", items: ["Go"] },
    { label: "Frameworks & Tooling", items: ["React"] },
  ]);
});

test("the published skill groups and legacy fields list the same skills", () => {
  const { skills } = loadResumeData();
  const grouped = skills.groups?.flatMap((group) => group.items);
  assert.deepEqual(new Set(grouped), new Set([...skills.programmingLanguages, ...skills.frameworks]));
});

test("featured projects keep the first two distinct names and validate the entire list", () => {
  const projects = ["A", "B", "C"].map(makeProject);
  const select = (...featuredProjects: string[]) =>
    getFeaturedProjects(makeResumeData({ projects, homepage: { featuredProjects } }));

  assert.deepEqual(select(" B ", "B", "", "A", "C"), [projects[1], projects[0]]);
  assert.throws(() => select("A", "B", "Unknown"), /Unknown featured project: Unknown/);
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
