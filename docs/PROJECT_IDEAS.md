# 💡 Project Ideas — Learn with Bix

Upcoming work only: remove an item when it ships (git history keeps delivered work).

🟡 In progress · 🔵 Planned · ⚪ Idea. IDs are stable references, not rankings.

## Reaching the first real users

There are no teachers or learners using the app yet. Prioritise small trials
with real families and a repeatable way to reach them. Use existing activities
to learn who finds Bix useful before expanding the feature list.

The [Poole outreach playbook](OUTREACH.md) gives local contact routes, messages
to adapt, a first-two-weeks sequence and follow-up questions for #70–76.

| # | Idea | First action and what to learn | Status |
|---|---|---|---|
| 70 | **First-family pilot** | Invite 5–10 families through the owner's existing contacts. Give each one relevant activity link, watch a first session where possible, and ask the grown-up a week later whether they chose to use Bix again and why. | ⚪ |
| 71 | **Parent community introductions** | Ask moderators of local parent groups and school/PTA communities whether an introduction is welcome. Share a short explanation and one relevant activity; try one community at a time and ask interested parents what brought them in. | ⚪ |
| 72 | **Home-education group trial** | Invite a local home-education group to try a small selection of existing activities. Ask which ages, subjects and situations they suit, and whether families use them again independently. | ⚪ |
| 73 | **Tutor and teacher introductions** | Invite 2–3 tutors or teachers to try one existing resource for a specific lesson or practice need. Learn whether it fits their work and whether they would recommend it to families before building more teacher tools. | ⚪ |
| 74 | **Library and community demonstrations** | Approach a local library, family centre or children's club about a short, adult-supported demonstration. Prepare a few activities and a take-home link or QR card; ask whether families try Bix at home afterwards. | ⚪ |
| 75 | **Launch and sharing pack** | Prepare a plain-language introduction, accurate screenshots, a short captioned demonstration and a printable QR card linking to a relevant public page or activity. Explain who Bix is for, what can be tried without an account and when a profile is needed. Adapt the pack for parents, community organisers and educators. | ⚪ |
| 76 | **Grown-up feedback route** | Provide an obvious way for a parent, carer or educator to report a problem or describe their experience, including from public Skills pages. Ask what they tried, what got in the way and what would bring them back; avoid requesting children's names or school details. | ⚪ |
| 77 | **Search discovery for existing activities** | Complete the live indexing and search-engine checks in [SEO.md](SEO.md#open-owner-checks). Start with a small set of useful existing guides, inspect actual search queries and visits, and improve those pages before creating more search content. | ⚪ |

**Suggested first steps:** prepare #75 and a simple #76 feedback route, then run
#70. Use what those families say to choose one wider channel from #71–74;
complete #77 alongside it. Judge each trial by whether families start an
activity, can finish it and choose to return, using observation and voluntary
grown-up follow-up initially. Keep recruitment and feedback adult-facing;
consent work remains in #11 and any new analytics implementation remains in #36.

## Teacher tools

### Everyday classroom jobs

| # | Idea | What it helps teachers do | Status |
|---|---|---|---|
| 48 | **Whole-class teaching display** | Present an illustrated worked example, edit the explanation, reveal steps and show a follow-up question with a hidden answer. Start with Year 3 Maths. | ⚪ |
| 51 | **Whole-class feedback sheet** | Turn teacher-observed mistakes and successes into a class feedback sheet with corrections, worked examples, follow-up questions and a separate key. | ⚪ |
| 57 | **Weekly preparation checklist** | Combine planner lessons' equipment and printing needs into an editable checklist with quantities and preparation dates. | ⚪ |
| 58 | **Morning starters and retrieval practice** | Make a short starter from previously taught topics, with printable or projected questions and separate answers. | ⚪ |
| 59 | **Support and stretch versions** | Prepare supported, core and reasoning versions for the same objective, using reviewed models and prompts. | ⚪ |
| 60 | **Vocabulary cards and working-wall prompts** | Print topic vocabulary with child-friendly definitions, examples and diagrams as display or desk cards. | ⚪ |
| 61 | **Independent and teaching-assistant task cards** | Turn a planner activity into pupil instructions and adult prompts, with equipment, a worked example and answers. | ⚪ |
| 62 | **Writing planning frames** | Prepare a writing stimulus, planning frame, vocabulary bank and pupil editing checklist for selected English genres. | ⚪ |
| 63 | **Pupil topic organisers** | Turn reviewed briefings into one-page pupil references with key facts, vocabulary, labelled diagrams and discussion questions. | ⚪ |
| 64 | **Exit tickets and hinge questions** | Check understanding with three printable questions or one projected question, plus answers and teacher follow-up prompts. Start within the assessment workflow. | ⚪ |
| 65 | **Homework and home-practice packs** | Combine a short practice sheet, illustrated reminder, parent-guide link, answers and an optional offline activity. | ⚪ |
| 66 | **Cover and lesson handover sheets** | Export planner lessons with timings, teaching points, resources, answers and a fallback activity for a colleague or supply teacher. | ⚪ |
| 67 | **Practical activity instruction cards** | Prepare illustrated Science or Geography steps, equipment lists and observation sheets from reviewed activities. | ⚪ |
| 68 | **Parents' evening conversation prompts** | Turn teacher-selected strengths and practice needs into a short agenda, family questions and an agreed next step. | ⚪ |

### Planning and resources

- **Saved plans:** add teacher access so plans can be saved and reopened.
- **Class pre-tests:** collect separate assessment evidence to inform teacher-reviewed plans; completion totals cannot diagnose gaps.
- **School sharing:** let authorised colleagues share and copy plans and resources privately.
- **More teacher notes:** Years 1–4 Science, History and Geography and Year 3 Maths have notes. Years 5–6, all English and Maths outside Year 3 are unwritten.
- **Practice sheet options:** consider page presets and better exports after #46's review.
- **Shared topic picker:** reuse year/subject topic lists across guides, briefings and planning.

Constraint for accounts and sharing: a teacher must never reach family profiles by sharing an identifier. Teacher accounts need an explicit school/class membership model (none exists in `server/db.js`), and evidence records stay separate from progress and rewards. Current tool contracts: [ARCHITECTURE.md](ARCHITECTURE.md#teacher-tools).

**When educator trials identify demand:** finish #46's review, then consider a small #48 pilot. Test demand for #58, #60 and #65 before building them. Keep preparation and handover outputs in the planner; prioritise saved plans if lost drafts prevent repeat use.

## Learner experiences

- **Year 3 wording review:** Maths and Science done; English (32 topics), History (22) and Geography (16) remain, in that order, against the learner-language standard in [AUTHORING.md](AUTHORING.md#review-content). Teacher/child and device review remain separate.

### Something to look forward to each day or week

Give families a recognisable edition they can talk about and share: "Have you
solved this week's mystery?" Each visit should deliver a discovery, a satisfying
reveal or something to make together. These are alternatives to pilot, not a
commitment to run every format at once.

The source already includes an ungated [daily puzzle](../src/pages/puzzle/DailyPuzzle.jsx)
at `/daily-puzzle`, rotating patterns, odd-one-out, riddles and missing numbers.
Build on that where suitable rather than introducing a second basic daily quiz.

| # | Idea and rhythm | What the family experiences | Status |
|---|---|---|---|
| 78 | **Today's Bix Challenge — daily** | Give the existing daily puzzle a prominent public entry, a useful hint and an illustrated explanation after solving. Pilot themed presentation and richer question types. Example: help Bix complete a broken stepping-stone pattern, then watch the route across the stream appear. A small, complete daily win using the existing foundation. | ⚪ |
| 79 | **Bix's Mystery Club — weekly** | A new illustrated case with three short clue puzzles and a final reveal. In **The Case of the Missing Picnic**, read a note, follow a tiny map and compare clues to find where Bix left the basket. Finish a whole case in one sitting; preview the next case's title afterwards. Give each case its own link so families can invite another household to solve it. | ⚪ |
| 80 | **What Is It? — daily picture reveal** | Start with an extreme close-up of an everyday object or living thing. Inspect the picture, request up to three clues and make a guess; then zoom out to reveal the whole photograph and one surprising fact. Example: a mysterious patterned surface turns out to be a butterfly's wing. Each edition offers a quick shared guessing moment. | ⚪ |
| 81 | **What Happens Next? — daily prediction** | Watch the beginning of a short illustrated sequence, choose a prediction and reveal what happens with a simple explanation. Example: predict which way a shadow moves when a torch moves around a toy. Use reviewed, unambiguous demonstrations; let children replay and change a condition where useful. The reveal should explain the result even after an incorrect prediction. | ⚪ |
| 82 | **Creature of the Week — weekly discovery** | Meet a mystery animal through a sound-off-friendly silhouette and habitat clues, reveal it, then explore an illustrated scene with three discoveries. Example: an octopus edition lets children find camouflage, inspect its arms and discover how it moves. Keep a printable fact card available with the edition; start with a small, fact-reviewed set rather than a new 3D world. | ⚪ |
| 84 | **Bix's Weekend Make — weekly hands-on mission** | Publish one illustrated make-and-test activity with common household materials, an on-screen prediction and a printable instruction card. Example: fold a sheet of paper in different ways to make a bridge between two stacks of books, then compare what it supports. This is a recurring format for #27, with grown-up guidance and a clear explanation of what to notice. Families can participate without uploading photos or buying a kit. | ⚪ |

**Next review:** run the [Family Friday Quiz](FAMILY_FRIDAY.md) with families to
check the real duration, question clarity and whether they want another quiz
next Friday. Use that feedback before adding another recurring format.

Keep the current edition playable without an account, with optional hints,
read-aloud and a clear ending in roughly 2–5 minutes (longer for a Weekend Make).
Keep published editions available in an archive, including their explanations;
there is no need to visit on consecutive days to catch up. Offer the same edition
to families, with visible "help me" and "make it trickier" choices where useful.
Recurring play stays separate from curriculum completion. Review facts, images
and activities before publication, and use licensed images with useful text
alternatives. Start with in-app discovery and shareable public links; any future
reminders should be a grown-up's explicit choice.

### Other learner ideas

| # | Idea | Upcoming work | Status |
|---|---|---|---|
| 9 | **Richer grown-up progress reports** | Show time spent and practice needs using a separate per-attempt record; define any reset scope carefully. | 🟡 |
| 10 | **Adaptive questions and support** | Pilot transparent, rule-based adjustments within one reviewed topic; start within the current session without new saved records. See the adaptive learning brainstorm below; persistent recommendations depend on #9 and #11. | ⚪ |
| 12 | **Phonics and rhyming games** | Practise sounds, rhymes and syllables using suitable letter-sound recordings. | ⚪ |
| 13 | **Story Maker and Story Sequencer** | Build silly stories or order picture cards, reusing suitable Year 3 English material. | ⚪ |
| 14 | **Offline, installable app** | Support play without a connection after defining a safe progress queue and merge policy. | ⚪ |
| 20 | **More Skills games** | Add short, replayable Maths, English or Geography practice; shortlist below. | ⚪ |
| 24 | **Avatar wardrobe** | Unlock hats, glasses, capes or a pet through achievements while preserving existing rewards. | ⚪ |
| 25 | **Bix's den** | Decorate Bix's room with earned topic objects that replay revision facts. Depends on #24. | ⚪ |
| 26 | **Boss rounds** | Add friendly mixed-topic finales with new art, without time pressure or failure. | ⚪ |
| 27 | **More real-world missions** | Expand grown-up-confirmed activities and mission stickers into more subjects, separate from curriculum completion. | 🟡 |
| 28 | **Teach the grown-up** | Let children set and mark a topic quiz for a grown-up. | ⚪ |
| 29 | **Pass-and-play for two** | Add cooperative or turn-taking Skills games on one device, independent of curriculum progress. | ⚪ |
| 31 | **Science notebook and geography passport** | Collect topic cards and exploration stamps with revision facts. Define earning rules. | ⚪ |
| 32 | **Seasonal events** | Offer themed activity packs with permanent stickers; plan at least a term ahead. | ⚪ |
| 33 | **Learning through story adventures** | Pilot one short, authored Bix adventure where solving a learning problem changes the scene. Offer support, stretch and a direct practice alternative; see the brainstorm below. Needs reviewed writing, art and device read-aloud checks (#8). | ⚪ |
| 69 | **Review curriculum introductions and quizzes** | Live for all 39 pathways (rollback switches in OPERATIONS.md). Awaits owner/teacher review (use `npm run journey:review`), device read-aloud checks and learner review; gates in [OPERATIONS.md](OPERATIONS.md#outstanding-review-and-known-limits). | 🟡 |

### Space Arithmetic extensions (#90)

Space Arithmetic is an area inside Solar System with Arithmetic Practice's
operations and options, reached by flying out of the system towards its
signpost or using More. `/skills/space-arithmetic` and the Maths
card open the same in-scene feature. Current behaviour
and review boundaries: [Skills authoring](SKILLS_AUTHORING.md#space-arithmetic)
and [Explorable worlds](EXPLORABLE_WORLDS.md). Teacher, family and physical-device
review must inform further work.

Four modes are live: Laser Blast (Sums, Number bonds, Count in steps) and the
Target Collector, Balance and Alien Sharing stations, all with Turbo, the laser
and streak power-ups, and a best streak per Laser Blast set kept in the browser. Next: review of
the operations, the question sets, the stations and their help ([next steps](SPACE_ARITHMETIC.md#next-steps)). Later
ideas: counting back on the runway, a rocket colour choice, optional fuel
missions with a free safe refuel/retry, and cooperative play. Define fairness before
adding fuel: thinking, help and pause stay free, and empty fuel must never block
practice. Adaptive levels, persistence, rewards and stories need separate scope.
Keep relaxed untimed flight, still view and answer-button autopilot available.

### Adaptive learning, personal paths and storytelling

**Brainstorm, not an implementation commitment.** Aim for Bix to respond to
what a child needs today without assigning them a fixed ability label. Start
with authored content and small, explainable rules; AI is not needed for these
ideas. Personalisation should improve understanding, confidence and choice,
rather than maximise time in the app. Validate demand through the family pilot
before building a system across every subject.

#### Different ways to adapt

| # | Idea | What a child might experience | Status |
|---|---|---|---|
| 85 | **A suggested next step** | Choose from “Practise something familiar”, “Try something new” and “Explore a story”. Later, offer up to three relevant activities with a plain reason such as “Another way to practise sharing equally”. Keep the full curriculum available. | ⚪ |
| 86 | **Support that responds** | Ask for a picture, counters, a read-aloud or a worked example at any point. After repeated difficulty, Bix offers one of these explicitly, then a fresh similar question. Removing support is also a choice. | ⚪ |
| 87 | **Gentle revisiting** | Bring back a small amount of previously practised material in a later visit, mixed with a current goal. A missed revisit leads to a reminder and another opportunity, with no overdue work or lost rewards. | ⚪ |
| 88 | **Preferences children can change** | Choose a story setting, familiar character or presentation option from a small reviewed set. A child can change their mind each session; themes never change the learning objective or hide other subjects. | ⚪ |
| 89 | **A grown-up learning companion** | Explain a suggestion using specific, limited evidence: “Tried grouping with counters; could try another sharing problem together”. Let the grown-up choose a focus or turn suggestions off, without ranking siblings or claiming to diagnose needs. | ⚪ |

These complement adaptive questions (#10) and story adventures (#33): a
**personalised path** suggests what to try; **adaptive difficulty** adjusts the
challenge within an objective; **adaptive support** changes the help available;
**storytelling** gives the learning a purpose. They can be tried separately.

#### Adaptive difficulty: change one thing at a time (#10)

Start within the child's selected year and one curriculum objective, using
reviewed question variants. For example, sharing equally could move from
arranging six objects into two groups, to sharing twelve, to explaining which
of two arrangements is fair. Stretch can mean reasoning or using a different
representation, rather than simply larger numbers or a higher school year.

A candidate rule to playtest: begin with the child's chosen level; after two
unsuccessful attempts on different questions, offer a worked example or a
simpler variant. After three independently correct answers across varied
examples, offer a trickier version. These numbers are starting hypotheses,
not validated mastery thresholds. Change one dimension at a time and avoid
bouncing between levels after every answer. A correct retry of the same
question is not independent evidence of understanding.

Keep “Show me”, “Let me try” and “Make it trickier” visible. Accept “Not sure”
without penalty. Hints and retries are legitimate learning, not failures;
notice whether help was used when deciding what to suggest. Do not infer
ability, attention or emotion from response speed, inactivity or a single
mistake. A child may be reading, using assistive technology or talking with a
grown-up. Reading and interaction demands should not accidentally become a
Maths difficulty setting. Offer help and a clear stopping point without timers
or pressure to continue.

#### Personalised paths: invitations, not gates (#85–89)

For a new child, use their selected year, chosen goal and optional short “try a
few” activity; avoid a compulsory placement test. For a returning child,
suggest a mix of familiar practice, a small next step and exploration. Keep
prerequisite links authored and reviewable, with optional refreshers rather
than locked topics. Never silently move a child into a different year.

Treat the evidence as uncertain and specific to an objective. Completion,
rewards and time spent do not establish mastery. Existing quiz evidence may
be useful only where its questions actually assess the skill being suggested;
check suitability and permitted use before reuse. Avoid a single permanent
ability score, “learning age”, diagnostic label or fixed visual/auditory learner
type. Preferences express current choices, not a classification of the child.

#### Learning through storytelling (#33)

Make the learning necessary to the action, rather than adding a paragraph
before a quiz. Start with one complete 5–8 minute adventure, with a shorter
practice route available. Possible pilots:

- **The broken bridge:** compare illustrated lengths to choose a replacement
  plank; test it, then see Bix cross. Support uses aligned objects or a ruler;
  stretch asks the child to explain why another plank will not fit.
- **The mixed-up invitation:** order picture events and choose connecting words
  so Bix's friends can follow the picnic instructions. Replay changes the
  invitation using reviewed alternatives, linking to Story Sequencer (#13).
- **The thirsty garden:** inspect simple evidence about plants and choose a
  sensible place and watering plan. Show a reviewed explanation of the outcome;
  keep imaginary characters distinct from scientific claims.

Use a small authored branching structure: an unexpected answer opens a helpful
scene, demonstration or retry, and every branch reaches a satisfying ending.
Offer the same story outcome with different support and reasoning opportunities;
children should not lose the ending because they needed help. Keep text brief,
illustrated and usable without sound, with optional read-aloud and reduced
motion. Avoid distressing stakes or Bix becoming sad when the child leaves.
Choose themes from reviewed options, with no need for personal disclosures,
photos, open chat or generated stories. An optional story map must keep built
curriculum activities open; story episodes must not automatically mark unrelated
curriculum challenges complete.

#### Safety, privacy and control

Prefer a small local rules engine operating on the current activity: no model,
remote inference or extra network requests. Session-only adaptation can be
piloted without adding a persistent learner profile. Any later saved preferences
or learning evidence need a defined purpose, minimum fields, retention/deletion
rules, account isolation and safeguarding review (#11), aligned with #9.
Browser-local storage is still child data on a shared device, not an account
security boundary. Keep learning evidence separate from completion and rewards;
clearing adaptation history must preserve earned progress.

Explain to grown-ups what changes, why and what is saved. Let them disable
personalised suggestions and clear only the associated evidence, with a clear
scope. Children should retain simple control over help, challenge and activity
choice. No sibling comparisons, leaderboards of ability, advertising profiles
or experiments optimising children's engagement. Keep analytics (#36) separate
from the evidence needed to help the individual child.

**AI is outside the initial proposal.** If a concrete unmet need later justifies
considering a model, assess a small on-device option separately. Local execution
alone does not make outputs safe or accurate. Require a tightly bounded task,
reviewed outputs/content constraints, no child-facing open conversation, no
training on children's responses, no external transmission and a deterministic
fallback. Agree safeguarding and educational review before a child-facing pilot;
do not make basic learning or personalisation depend on a model.

#### A small first experiment

1. Choose one existing topic with a teacher-reviewed objective, a worked example
   and supported/core/stretch variants. Define the rule table before coding.
2. Pilot child-chosen support and challenge first, then offer session-only
   adjustments (#10/#86). Add one short story version of the same objective
   (#33) to explore whether the narrative helps explain the learning.
3. Observe with families: can children explain their answer, use the help,
   transfer the idea to a fresh example and leave comfortably? Ask which version
   they prefer and why. Treat a small pilot as qualitative evidence, not proof
   of learning gains; longer sessions are not the success measure.
4. Only if useful, scope saved suggestions and revisiting (#85/#87/#89) after
   privacy review. Test rule boundaries, mixed outcomes, missing evidence,
   manual overrides and profile isolation before wider rollout. Keep a reviewed
   fixed sequence available when adaptation is off or unavailable.

Technical checks should prove predictable rules, unchanged completion/access
and isolation. Teacher content review should check progression, misconceptions
and story accuracy. Child/family review should assess clarity, confidence and
choice; device/accessibility review should check both themes, touch, keyboard,
read-aloud and reduced motion. These are separate checks, not substitutes.

**Skills game shortlist (#20):**

- **Maths:** Math Sentence Builder, Compare the Numbers, Math Maze, Clock Quiz, Skip Count Jump, Estimate It!, Magic Squares, Number Line Jump, Odd or Even Sort, Shape Sorter 3D, Pattern Play, Tally Marks Trainer, Math Bingo.
- **English:** Sentence Fixer, Word Picture Puzzle, Riddle Time, Emoji Sentences, Picture Vocabulary, Alphabet Adventure, Listening & Repeat.
- **Geography:** Find the Ocean, Country Puzzle, Map Memory Match (country ↔ landmark), Find My Neighbour, Landform Adventure, Weather Around the World, Where Animals Live, Earth Layers Explorer, Natural Wonders Quest, Travel Routes, Around My Home, People & Languages, Seasons Around the World, Save Our Planet, Day & Night Map, Water vs Land Sort, Earth from Space.

### Playful learning shortlist (future "Bix's Workshop")

Prototype through Skills Mode, one at a time; playtest each before the next.
Secret Rule Zoo (`/rule-zoo`, #43) is built and awaits a playtest.

| Idea | Experience |
|---|---|
| Bix's Repair Shed | Choose lengths, supports and materials to repair a toy vehicle's crossing, test it and inspect what happened. Strongest product candidate. |
| Word Wizard Theatre | Build a sentence from tiles; characters act it out; change a word or mark to change the scene. |
| Monster Picnic | Portion food, fill cups and rearrange seats to meet creatures' visible needs; no timer. |
| Bix Gets It Wrong | Bix makes one visible mistake; the child corrects it and Bix retries. Low-cost test of a responsive Bix. |
| Balance Beasts | Balance weighted creatures on an equal-arm balance; swap equivalent groups. |
| Parcel Pals | Rotate and pack grid-footprint gifts into a box. |
| Fold-a-Friend | Decorate half a sheet, predict, unfold a symmetrical creature. Next small experiment. |
| Secret Message Club | Decode a picture-symbol note with a visible key, then write one. |
| Copycat Club | Describe a hidden arrangement for a partner to rebuild; test with pairs first. |

Design rules: first meaningful action within 10–20 seconds; 2–5 minute activities
with an obvious ending; nothing deteriorates while away (no expiring events,
attendance rewards or loot); tap-to-place and keyboard alternatives to dragging;
"show me / let me try / make it trickier" without secretly classifying the
child; no automatic curriculum completions. Each idea's playtest targets its
central action, not more animation.

## Technical improvements

| # | Idea | Upcoming work | Status |
|---|---|---|---|
| 6 | **Shared English question data** | Move the remaining Year 3 English games onto `EnglishPracticeGame` (adding-prefixes, doubling-before-a-suffix, the-suffixes-ation-and-ly and words-often-misspelt are done). Add a `toPracticeQuestion` adapter beside the bank, lay the question out with `blocks`, and prove identical play with `replayParity` (`tests/components/helpers/englishReplay.jsx`) against the old game before replacing it. Next: tricky-sounds-y-and-ou, homophones, word-families; then Years 2, 4 and 5 bespoke games. | 🟡 |
| 11 | **Safeguarding and parental consent** | Confirm hosting/supplier agreements and implement requirements from the qualified review. | 🟡 |
| 15 | **Geography expansion** | Replace secondary Year 4 sources and agree further Years 5–6 depth after review. | 🟡 |
| 36 | **Privacy-safe analytics** | After #11, configure PostHog EU with agreed consent, a signed DPA and named events; disable IP capture, autocapture and replay. | 🟡 |
| 42 | **History awards** | Decide Year 2/4 award membership without changing earned awards. | 🟡 |
| 44 | **Ocean Explorer expansion** | Scope travel to new areas after fact and device review. | 🟡 |

## Manual reviews

| # | Review | What to check | Status |
|---|---|---|---|
| 7 | **Accessibility and keyboard audit** | Play every interaction with keyboard and screen-reader support; check reduced motion and both themes. | ⚪ |
| 17 | **Solar System meteor** | Measure touch behaviour and performance on a real phone and tablet. | 🟡 |
| 38 | **English and Science playthroughs** | Check answers, hints, saving, celebrations, touch, keyboard, themes and read-aloud using disposable profiles. | 🟡 |
| 43 | **Secret Rule Zoo playtest** | Observe children before choosing two-feature rules or child-made creatures. | 🟡 |
| 46 | **Printable practice** | Get teacher feedback on Years 1–6 content, classroom use and photocopy quality. | 🟡 |
| — | **Teacher notes and parent guides** | Obtain teacher review of the teacher notes (Years 1–4 Science, History and Geography; Year 3 Maths) and each parent guide. | ⚪ |
| — | **Read-aloud devices (#8)** | Verify voices on real phones and tablets. | 🟡 |
| — | **Safeguarding (#11)** | Obtain qualified advice on sign-up, data handling and consent. | 🟡 |
| — | **Geography (#15)** | Play Years 2 and 4 and review Years 1–4 on phones and tablets. | 🟡 |
| — | **History (#42)** | Review Years 2–4 on physical devices. | 🟡 |
| — | **Ocean Explorer (#44)** | Review facts, controls and device performance before expanding travel. | 🟡 |

**Suggested order:** prepare the first-family pilot (#70, #75, #76) alongside safeguarding (#11), accessibility and device reviews. Continue authoring improvements (#6) already underway. Use pilot feedback to choose the next distribution channel and product change. Design per-attempt records (#9) and analytics (#36) after the consent review.
