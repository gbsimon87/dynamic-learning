# Learn with Bix — agent guide

React + Vite learning app for primary-school children (Years 1–6, ages 5–11).
Two modes: **Skills Mode** (standalone, ungated mini-games) and **Curriculum
Mode** (progress-tracked UK National Curriculum path; all built challenges are
open). Write for the year group a piece of content targets.

## Start here

Read `docs/PROJECT_KNOWLEDGE.md`, the short current guide. It links to
architecture, commands, inventory, maintained examples and task-specific
sources; load only the references you need.

The working guides are the skills in `.claude/skills/`. Claude Code loads them
on demand; other agents (Codex, Cursor, Copilot, Gemini) should read the
`SKILL.md` as plain Markdown. **Read the matching one before starting — this
file deliberately does not repeat them.**

| Task | Skill |
| --- | --- |
| Build all 4 challenges for a curriculum topic | `building-curriculum-topics` |
| Add or fix a single curriculum challenge | `add-curriculum-challenge` |
| Add a new year group or subject | `add-curriculum-year` |
| Add a Skills Mode mini-game | `add-skill-game` |
| Add another real star system to the Solar System page | `add-star-system` |
| Touch progress, persistence, or unlock rules | `curriculum-progress` |

| Need | Read |
| --- | --- |
| Build a subject for a year (the owner pastes this prompt) | `docs/templates/course-start-prompt.md` |
| Curriculum courses and challenges | `docs/AUTHORING.md` |
| Standalone Skills Mode games | `docs/SKILLS_AUTHORING.md` |
| Coding rules from past bugs | `docs/ENGINEERING_RULES.md` |
| Deployment | `render.yaml`, `docs/OPERATIONS.md` |
| Upcoming work | `docs/PROJECT_IDEAS.md` |

Docs hold only what is true now and what is still to do: no changelogs, dated
build records or trackers (git keeps history).

## Non-negotiables

1. **Learner progress is irreplaceable.** Production uses the API + MongoDB;
   local development defaults to the browser store. Never assume a reset is
   safe. Never change the stored shape, the storage key, or an unlock rule
   without reading the `curriculum-progress` skill first.
2. **`docs/curriculum/` decides what we teach.** It holds the statutory
   programmes of study verbatim, with each of our topics mapped to the
   requirement it serves. Read a topic's row before writing its questions, and
   never paraphrase statutory text when saving a new programme of study.
3. **Both themes, large touch targets.** Colour comes from the `--light-*` /
   `--dark-*` tokens in `App.css`. New topics keep the built years' visual
   teaching approach: illustrated introductions, worked examples and useful
   question models/manipulatives. Follow `docs/VISUAL_RECIPES.md` and the
   matching subject renderer.
4. **Prove the change at the right scope.** Use focused checks during
   development and at intermediate handoffs. Run `npm run lint`, `npm test` and
   `npm run build` once when the final implementation is ready for
   merge/release; repeat only checks warranted by later changes, failures or
   unresolved risk. Progress, accounts and shared infrastructure need broader
   regression checks immediately. Follow `docs/VALIDATION.md`; report deferred
   final checks explicitly.

## How to work

**The smallest complete change.** Solve the whole task with the least new code.
Before writing, read the code the task touches and list every place the change
must reach: callers, tests, fixtures, config, exports, and anything it could
break or expose for users. Then take the first option that fully works:

1. Does it need to exist? Skip features, options and flexibility nobody asked
   for, and name them in one line.
2. Already in this codebase (a helper, component, pattern)? Use it the way the
   surrounding code does.
3. A standard library or platform feature, or an installed dependency? Use it.
   Never add a dependency for a few lines. A house component beats a native
   widget.
4. Otherwise, the minimum code a reader understands at a glance.

- Be lazy about the solution, never about the change: finish the callers,
  tests and fixtures it breaks. Keep the codebase's structure and conventions.
- No abstraction, wrapper, option or "for later" code nobody asked for.
  Deletion beats addition.
- Bug fix: grep every caller of the function you touch, then fix the root
  cause once in the shared code. Moved code keeps its error handling and
  validation.
- New non-trivial logic (a branch, loop, parser, or a new script) gets one
  small test. A shortcut with a known limit gets a comment:
  `shortcut: <the limit>, <when to upgrade>`. Otherwise comment only the why.
- Never cut: validation at trust boundaries, error handling that prevents data
  loss, security, accessibility, anything the user asked for.
- End each reply with one or two lines on what you skipped or did not check,
  and any risk the user must know.

The owner may say "ponytail lite" (build what was asked; name the smaller
option and let them pick), "ponytail ultra" (also push back on any part of the
request the need does not justify) or "normal mode" (drop this section's
minimalism, keep everything else).

**Model selection.** Use the model most appropriate for the task, even if it is
not the strongest available. Match capability and reasoning effort to the
task's complexity and risk, balancing quality, speed and cost. When model
selection is unavailable, say so rather than claiming to switch.

**Subagents only when they pay for themselves:** independent work that can run
in parallel, or a broad search whose file dumps you don't need. Never for work
you can do in a handful of tool calls. Give each the cheapest model that can do
it well: haiku for search and lookup, sonnet for routine building and checks,
opus only for hard reasoning, or a review where a miss is costly. At most 2 at
once.

## Browser checks

**A last resort.** Use affected lint/tests first, adding or extending a
meaningful test where needed; build if the browser target requires it.
`tests/components/` playthrough tests drive whole challenges in jsdom. Open the
browser only for what jsdom cannot show: canvas, WebGL and 3D scenes, real
layout or overlap, drag, maps. Then make it one batched pass, with every
viewport and both themes in one script. Fix everything it shows, confirm with
at most one more pass, and say in the report what was not checked in a browser.

If browser tooling is unavailable in the session, do not stop, do not treat it
as an application error, and do not change the project to work around it.
Continue with code, tests, lint and build; state that browser verification
could not be done. Do not retry unavailable tooling unless asked.

## Authoring records

Use `docs/templates/` for topic briefs, strand-agent briefs and the working
course record. Working notes for a build live in gitignored `.superpowers/` and
are discarded when it finishes; anything lasting goes into the reference it
belongs to (inventory, operations, architecture, authoring). Report what was
implemented, technically validated, content-reviewed and device-reviewed
separately. Automated checks cannot certify a child's learning experience.
