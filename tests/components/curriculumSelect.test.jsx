import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { expect, it, vi } from "vitest";
import { AuthContext } from "../../src/context/auth-context";
import CurriculumSelectPage from "../../src/pages/curriculum/CurriculumSelectPage";
import { loadCurriculum } from "../../src/data/curriculumRegistry";
import { isChallengeImplemented } from "../../src/data/challengeAvailability";
import { getYearStats } from "../../src/data/curriculumProgressStats";

const fake = vi.hoisted(() => ({ getProgress: vi.fn(async () => null) }));
vi.mock("../../src/data/store", () => ({ store: fake }));

const CORE_SUBJECTS = ["Maths", "English", "Geography", "Science", "History"];
const ALL_SUBJECTS = [
  ...CORE_SUBJECTS,
  "Art & Design", "Computing", "Design & Technology", "French", "Music", "PE",
  "Relationships & Health",
];

function mount(child = null) {
  return render(
    <AuthContext.Provider value={{ child }}>
      <MemoryRouter initialEntries={["/curriculum?pick=1"]}>
        <Routes>
          <Route path="/curriculum" element={<CurriculumSelectPage />} />
          <Route path="/curriculum/year/5/french" element={<p>Course opened</p>} />
          <Route path="/curriculum/year/6/math" element={<p>Year 6 Maths opened</p>} />
          <Route path="/curriculum/year/6/science" element={<p>Year 6 Science opened</p>} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );
}

function subjectNames() {
  const section = screen.getByRole("region", { name: /Your subject/ });
  return within(section).getAllByRole("button").map((button) =>
    button.querySelector(".cs-subject-name").textContent
  );
}

it.each([1, 2, 3, 4, 5, 6])("shows every subject with availability for saved Year %i", (yearGroup) => {
  mount({ yearGroup });
  expect(subjectNames()).toEqual(ALL_SUBJECTS);
  const availableSubjects = yearGroup >= 5 ? ALL_SUBJECTS : CORE_SUBJECTS;

  for (const name of ALL_SUBJECTS) {
    const button = screen.getByRole("button", { name: new RegExp(name) });
    const available = availableSubjects.includes(name);
    expect(button.getAttribute("aria-disabled")).toBe(available ? null : "true");
    expect(button.classList.contains("is-locked")).toBe(!available);
    if (available) expect(within(button).getByText("Start →")).toBeTruthy();
    expect(within(button).queryByText(/coming soon/i)).toBeNull();
  }
});

it("shows every subject for saved Year 6", async () => {
  const user = userEvent.setup();
  mount({ yearGroup: 6 });
  expect(subjectNames()).toEqual(ALL_SUBJECTS);
  await user.click(screen.getByRole("button", { name: /Science/ }));
  expect(screen.getByText("Year 6 Science opened")).toBeTruthy();
});

it("updates available courses when the learner changes year and opens the chosen course", async () => {
  const user = userEvent.setup();
  mount({ yearGroup: 5, subjects: ["french"] });
  expect(screen.getByRole("button", { name: /French/ }).textContent).toContain("Your pick");

  for (const year of [1, 2, 3, 4]) {
    await user.click(screen.getByRole("button", { name: new RegExp(`^Year ${year}`) }));
    expect(subjectNames()).toEqual(ALL_SUBJECTS);
    const french = screen.getByRole("button", { name: /French/ });
    expect(french.getAttribute("aria-disabled")).toBe("true");
    expect(french.textContent).not.toContain("Your pick");
    await user.click(french);
    expect(screen.getByRole("heading", { name: "Pick your adventure" })).toBeTruthy();
    french.focus();
    await user.keyboard("{Enter} ");
    expect(screen.getByRole("heading", { name: "Pick your adventure" })).toBeTruthy();
  }

  await user.click(screen.getByRole("button", { name: /^Year 5/ }));
  expect(subjectNames()).toEqual(ALL_SUBJECTS);
  expect(screen.getByRole("button", { name: /French/ }).getAttribute("aria-disabled")).toBeNull();
  expect(screen.getByRole("button", { name: /French/ }).textContent).toContain("Your pick");
  await user.click(screen.getByRole("button", { name: /French/ }));
  expect(screen.getByText("Course opened")).toBeTruthy();
});

it("keeps all subjects before and after choosing a year", async () => {
  const user = userEvent.setup();
  mount();
  expect(subjectNames()).toEqual(ALL_SUBJECTS);
  expect(screen.getAllByText("Pick a year first")).toHaveLength(ALL_SUBJECTS.length);

  await user.click(screen.getByRole("button", { name: /^Year 1/ }));
  expect(subjectNames()).toEqual(ALL_SUBJECTS);
  expect(screen.queryByText("Pick a year first")).toBeNull();
});

it("opens the staged Year 6 Maths pathway", async () => {
  const user = userEvent.setup();
  mount({ yearGroup: 6, subjects: ["math"] });
  await user.click(screen.getByRole("button", { name: /Maths/ }));
  expect(screen.getByText("Year 6 Maths opened")).toBeTruthy();
});

it("shows how much of a started subject is done, and nothing on untouched ones", async () => {
  const curriculum = loadCurriculum(6, "math");
  const category = curriculum[0];
  const topic = category.topics[0];
  const data = { [category.id]: { topics: { [topic.id]: { completedChallenges: [Number(topic.challenges[0].id)] } } } };
  fake.getProgress.mockImplementation(async (_id, year, subject) =>
    year === 6 && subject === "math" ? { schemaVersion: 1, data } : null);
  const isBuilt = (topicId, challengeId) => isChallengeImplemented("math", 6, topicId, challengeId);
  const percent = Math.max(1, getYearStats(data, curriculum, isBuilt).percent);

  mount({ _id: "child-1", yearGroup: 6 });
  const maths = screen.getByRole("button", { name: /Maths/ });
  await waitFor(() => expect(maths.textContent).toContain(`${percent}% done`));
  expect(screen.getByRole("button", { name: /Science/ }).textContent).not.toMatch(/%/);
  expect(screen.queryByText("Ready")).toBeNull();
});
