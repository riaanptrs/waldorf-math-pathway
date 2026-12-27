# Waldorf Math Pathway

A first repository for a Waldorf-inspired Grade 1 through Grade 9 online math practice site.

The goal is to create a child-friendly website similar in spirit to a Waldorf
pathway: gentle lessons, practical arithmetic, story problems, and exercises
children can complete online. Grade 5 now has a first block for decimal
fractions, metric measure, fraction review, symmetry, ancient measures, and
freehand geometry. Grade 6 focuses on business math, percentages, budgeting,
simple interest, and geometry. Grade 7 continues with gentle arithmetic
practice, story problems, and rhythmic number work. Grade 8 adds number bases,
scientific notation, Pythagorean theorem, percent growth, dimensional analysis,
proportions, exponent laws, and mensuration. Grade 9 extends the path into
Algebra I readiness with equations, systems, negative exponents, radicals,
linear functions, quadratics, coordinate geometry, and growth models.

## Grade 8 mathematics entry point

The [practice room](https://riaanptrs.github.io/waldorf-math-pathway/#practice) now has a Grade 8 quick guide linking existing interactive exercises and the Grade 8 block and geometry maps. See [the archived former English Pathway maths plan and crosswalk](docs/GRADE_8_MATH_PLAN_TRANSFER.md). No existing mathematics lesson was replaced. The separate [English Grade 8 course](https://riaanptrs.github.io/Waldorf-English-Pathway/grade-8.html) focuses on English language and literature.

## Current Learning Experience

- Static website that opens from `index.html`
- Original Grade 4 through Grade 9 sample math exercises
- Gentle answer checking
- Student-first lesson flow: warm up, discover, practise, check, and reflect
- Grade filtering so learners can stay inside the right developmental block
- Try-first activities with examples and methods hidden behind optional support
- Three levels of feedback after incorrect attempts: a noticing prompt, a method prompt, then guided-answer access
- Guided worksheet-style activities with Portuguese examples, step checks, and answer keys
- Extra practice sets and a student reflection prompt after successful work
- Three curated bilingual practice variations for each of the 20 foundational Grade 5 and early Grade 6 lessons that previously had no practice bank
- Daily Fact Rhythm for Grades 1–7, with age-appropriate operation sets, learning and fluency paths, optional timing, personal records, and a six-fact recovery round
- Complete original Grade 5 Fraction Path with ten sequenced bilingual lessons, visual fraction bars, guided discovery, optional steps, and cumulative practice
- Grade 4 foundation path inspired by Dorothy Harrer's developmental sequence: regrouping, square measure, fraction sharing, fractional remainders, and square-number patterns, all rewritten as original activities.
- Complete original Grade 7 Ratios and Rates Path with twelve bilingual relationship-first lessons, visible ratio groups, similar figures, shadows, direct and inverse change, and lever balance
- Grade 7 [Compound Proportion](compound-proportion/index.html): three guided examples and fifteen bilingual problems. Learners try an answer first, then choose help after an incorrect attempt; guidance checks one question at a time through comparison fractions, cross-multiplication, division and verification. Rebuild with `node scripts/build-compound-proportion.cjs`.
- Complete original Grade 8 Proportions and Graphs Path with ten bilingual lessons connecting constant rates, tables, equations, coordinate graphs, direct and inverse proportion, scale, and practical cost
- Complete original Grade 9 Algebra I Foundations Path with thirteen bilingual lessons progressing from expression meaning through equations, formulas, inequalities, linear models, and graphical systems
- Original historical-geometry path using string, marked rope, shadow measurement, paper solids, cone sections, and an Earth-circumference model before formal calculation
- Grade 6–9 Competency Labs with sixteen original bilingual diagnostic lessons covering durable arithmetic, percent change, irrational and Pythagorean reasoning, dimensional analysis, mensuration, algorithms, functions, systems, quadratic area models, and growth
- Meaningful vertical-subtraction progression across Grades 3 and 4, plus an age-neutral recovery diagnostic linked from later-grade lessons
- Developmental long-division pathway from Grade 4 sharing stories through Grade 5 efficient notation and Grade 6 decimal quotients, with a later-grade recovery diagnostic
- Three-block Grade 4 fraction pathway grounded in varied wholes, observed equivalence, common denominators, simple multiplication, and a later-grade recovery diagnostic
- Responsive table-and-coordinate-graph models that let learners see a relationship before applying its equation
- Waldorf-inspired visual direction
- Supabase Auth and progress saving through the same guardian/learner tables as Waldorf English Pathway

## Math blocks by grade

The [math block pathway](math-blocks/index.html) maps the supplied Waldorf Essentials guidance for Grades 1–8 into 21 routes, reusing existing topics and adding 30 original bilingual lessons for identified gaps. The [teacher guide](math-blocks/teacher.html) explains the rationale and online adaptations. The full Grade 6 source now supplies three main blocks and 24 original weekly review invitations. Grade 7/8 source limits and optional standards expansions are labelled. See [the source map](docs/NIELSEN_MATH_BLOCK_MAP_2026-10-21.md). Rebuild with `node scripts/build-math-blocks.cjs` and check with `node scripts/audit-math-blocks.cjs`.

## Geometry lesson plans

The [grade-by-grade geometry plans](geometry/plans/index.html) add 26 original English/Portuguese practical lessons for Grades 1–8, especially comparative forms in Grade 4 and symmetry-led construction bridges in Grade 5. Each includes materials, a timed sequence, a diagram, worked practice answers and teaching adaptations. The directly reviewed Jarman transcription adds line envelopes, congruence, equal-area construction, loci, triangle centres, measured views and pointed-solid volumes. See [the current source review](docs/JARMAN_GEOMETRY_FOLLOWUP_2026-10-19.md) for evidence and limitations. Rebuild with `node scripts/build-geometry-plans.cjs` and verify with `node scripts/audit-geometry-plans.cjs`.

## Curriculum Note

The September 29 release adds 35 original bilingual lessons across Grades 1–8, including place-value exchanges, decimal operations, signed numbers, practical projects, constructions, statistics and a five-lesson Grade 7 bracket-algebra sequence covering `(2x + 2)²`. All 227 lessons have at least three curated practice questions, teaching guidance and conceptual hints, and all Grades 1–9 activity keys are registered in the shared cloud catalogue. See [the completion record](docs/COURSE_COMPLETION_2026-09-29.md) for content, verification and the approved database update.

Eight original bilingual hands-on investigations now extend Grades 1–8 using Ron Jarman's teaching approach. See [the grade-by-grade teaching review](docs/JARMAN_TEACHING_REVIEW.md) for key concepts, practical examples, source pages, and differences from the existing sequence.

The initial exercise examples are original. Jamie York-style ideas or other
published curriculum materials should be adapted only from notes you own, with
permission, or by creating original exercises inspired by the same learning
goals rather than copying protected workbook text.

The attached middle-school source is organized through eighth grade and notes
that fuller algebra belongs mainly in ninth grade. The Grade 9 lessons here are
therefore original bridge lessons that extend the Grade 8 goals into common
Algebra I preparation rather than copied book material.

## Suggested Next Steps

1. Add Grade 9 pathways for quadratics, combinations and permutations, and Euclidean/descriptive geometry.
2. Extend the new decimal and construction lessons into longer classroom projects.
3. Deepen the Grade 6 business math block with more interactive portfolio tasks.
4. Use classroom observations to refine the existing core, application and cumulative practice sets.
5. Add visual manipulatives for signed numbers, geometry, and early algebra.
6. Record hints used and independent mastery in the learner portfolio once the shared database schema is ready.
