# Implementation Plan: Fitness App

## Overview

Build a fully static fitness website using vanilla HTML, CSS, and JavaScript. All sections (Hero, Workout Programs, Exercise Library, Goal Tracker, BMI Calculator) live in a single `index.html`. JS modules are loaded as ES modules and initialized from `main.js` on `DOMContentLoaded`. Data is defined in `data.js`. Tests run with Vitest + fast-check as dev-only dependencies.

---

## Tasks

- [~] 1. Scaffold project structure and configure test runner
  - Create the directory tree: `css/`, `js/`, `assets/images/`, `tests/`
  - Add `package.json` with `vitest` and `fast-check` as `devDependencies` (exact versions)
  - Add `vitest.config.js` pointing at the `tests/` directory
  - Add `.gitignore` excluding `node_modules/`
  - _Requirements: 7.1, 7.3_

- [ ] 2. Create static data file
  - [-] 2.1 Write `js/data.js` with `PROGRAMS` and `EXERCISES` arrays
    - Define at least 3 `WorkoutProgram` objects (id, title, goal, difficulty, duration, description ≤ 150 chars, image path, exerciseIds)
    - Define at least 10 `Exercise` objects (id, name, muscleGroup, difficulty, equipment, instructions array)
    - Export both arrays as named ES module exports
    - _Requirements: 2.1, 3.1_

- [ ] 3. Write CSS files
  - [~] 3.1 Create `css/reset.css`
    - Minimal box-sizing reset, margin/padding zero, `inherit` font rules
    - _Requirements: 6.1_
  - [~] 3.2 Create `css/base.css`
    - CSS custom properties for color palette (meeting WCAG 4.5:1 body contrast, 3:1 large-text contrast)
    - Typography scale, base `font-family`, `line-height`
    - _Requirements: 6.6_
  - [~] 3.3 Create `css/layout.css`
    - Mobile-first single-column layout; `min-width: 768px` media query for multi-column grid/flex
    - Sticky nav rule using `position: sticky` with `@supports` fallback to `position: static`
    - _Requirements: 1.4, 6.2_
  - [~] 3.4 Create `css/components.css`
    - Card styles (border/shadow to distinguish adjacent cards), modal overlay, buttons, form inputs, progress bar, focus-visible indicator, hamburger icon
    - _Requirements: 2.3, 4.4, 6.7_
  - [~] 3.5 Create `css/sections.css`
    - Hero section, Workouts section, Exercise Library section, Goal Tracker section, BMI Calculator section, Footer
    - Responsive adjustments per section at 768px and 1280px breakpoints
    - Distinct visual indicators for each BMI WHO category (color/badge classes)
    - _Requirements: 1.1, 1.5, 5.4, 6.1_

- [ ] 4. Build `index.html` structure
  - [~] 4.1 Write the full `index.html` skeleton
    - `<head>`: charset, viewport meta, title, link all five CSS files in order
    - `<header>` with `<nav>`: logo/site name, `<ul>` of anchor links (Home, Workouts, Exercises, Goal Tracker, BMI Calculator), hamburger `<button aria-expanded="false" aria-label="Toggle navigation">`
    - `<main>` with five `<section>` elements, each with a matching `id` attribute
    - `<footer>`: site name, description ≤ 160 chars, duplicate nav links
    - Load all JS modules via `<script type="module" src="js/main.js">`
    - _Requirements: 1.3, 1.5, 7.1_
  - [~] 4.2 Write Hero section markup
    - `<h1>` headline, `<p>` subheadline, at least one `<a>` or `<button>` CTA with visible text label
    - _Requirements: 1.1_
  - [~] 4.3 Write Workout Programs section markup
    - Difficulty filter `<select>` or button group with `aria-label`
    - Empty card container `<div id="programs-container">` for JS rendering
    - Shared `<dialog id="workout-modal">` (or `<div role="dialog" aria-modal="true">`) with close button
    - _Requirements: 2.2, 2.4, 2.5_
  - [~] 4.4 Write Exercise Library section markup
    - Search `<input type="search">` with `aria-label`, muscle group `<select>` filter
    - Empty card container `<div id="exercises-container">` for JS rendering
    - Shared `<dialog id="exercise-modal">` with close button
    - _Requirements: 3.2, 3.3, 3.4, 3.5_
  - [~] 4.5 Write Goal Tracker section markup
    - Goal creation form with fields: title, target value, current value, unit; submit button; inline error containers with `role="alert"`
    - Empty goals list container `<div id="goals-container">` for JS rendering
    - _Requirements: 4.1, 4.5_
  - [~] 4.6 Write BMI Calculator section markup
    - Form with height (cm) and weight (kg) inputs, submit button
    - Result container `<div id="bmi-result">` (hidden by default)
    - Inline error containers with `role="alert"` for each field
    - _Requirements: 5.1, 5.5, 5.6_

- [ ] 5. Implement `js/nav.js`
  - [~] 5.1 Write `nav.js` module
    - `init()`: attach `scroll` listener → add/remove `nav--sticky` class on `<header>` when `scrollY > 0`
    - Hamburger button: `click` and `keydown` (Enter/Space) listeners → toggle `.nav__menu--open` on `<ul>`, toggle `aria-expanded` on button
    - Anchor `<a href="#...">` clicks: call `element.scrollIntoView({ behavior: 'smooth' })` and prevent default jump
    - _Requirements: 1.2, 1.4, 6.3, 6.4_
  - [ ]* 5.2 Write unit tests for `nav.js`
    - Test hamburger click sets `aria-expanded="true"`, second click sets `aria-expanded="false"`
    - Test hamburger Enter/Space keydown triggers toggle
    - Test smooth scroll is called on anchor click
    - _Requirements: 6.4_

- [ ] 6. Implement `js/workouts.js`
  - [~] 6.1 Write `workouts.js` module
    - `init()`: import `PROGRAMS` from `data.js`, call `renderCards(PROGRAMS)`, attach difficulty filter listener, attach modal close listeners
    - `renderCards(programs)`: clear `#programs-container`, create card DOM nodes (title, goal, difficulty, duration, description, image with `width`/`height`), append; if empty render `<p class="empty-state">No programs found</p>`
    - `filterByDifficulty(level)`: filter `PROGRAMS`, call `renderCards`
    - `openModal(program)`: populate `#workout-modal` with program title + exercise list, call `showModal()` or set display
    - `closeModal()`: hide modal, restore focus to triggering card
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 7.4_
  - [ ]* 6.2 Write property test for workout difficulty filter
    - **Property 9: Difficulty filter returns only matching programs**
    - **Validates: Requirements 2.4**
    - Use `fc.constantFrom('Beginner', 'Intermediate', 'Advanced')` × `fc.array(programArbitrary)`
    - Assert every returned program has `difficulty === selectedLevel`
  - [ ]* 6.3 Write unit tests for `workouts.js`
    - Test `filterByDifficulty('Beginner')` returns only Beginner programs
    - Test empty result renders "No programs found" message
    - _Requirements: 2.4, 2.5_

- [ ] 7. Implement `js/exercises.js`
  - [~] 7.1 Write `exercises.js` module
    - `init()`: import `EXERCISES` from `data.js`, call `renderCards(EXERCISES)`, attach debounced search listener (300ms), attach muscle group filter listener, attach modal close listeners
    - `renderCards(exercises)`: clear `#exercises-container`, create card DOM nodes, append; if empty render `<p class="empty-state">No exercises found</p>`
    - `applyFilters()`: read search term (case-insensitive) and selected muscle group, filter `EXERCISES` matching both conditions simultaneously, call `renderCards`
    - `openModal(exercise)`: populate `#exercise-modal` with all exercise fields + instructions, show modal
    - `closeModal()`: hide modal, restore focus
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_
  - [ ]* 7.2 Write property test for exercise search filter
    - **Property 7: Exercise search returns only matching exercises**
    - **Validates: Requirements 3.2, 3.3**
    - Use `fc.string()` × `fc.array(exerciseArbitrary)`
    - Assert every returned exercise contains the search term in `name` or `muscleGroup` (case-insensitive)
  - [ ]* 7.3 Write property test for combined search + muscle group filter
    - **Property 8: Combined search and muscle group filter satisfies both conditions**
    - **Validates: Requirements 3.3**
    - Use `fc.string()` × `fc.constantFrom(...muscleGroups)` × `fc.array(exerciseArbitrary)`
    - Assert every returned exercise matches search term AND belongs to selected muscle group
  - [ ]* 7.4 Write unit tests for `exercises.js`
    - Test search-only filter, muscle-group-only filter, combined filter, empty result
    - _Requirements: 3.2, 3.3, 3.5_

- [ ] 8. Implement `js/goals.js`
  - [~] 8.1 Write `goals.js` module — core logic
    - `loadGoals()`: `JSON.parse(localStorage.getItem('fitness_goals'))` wrapped in try/catch; return `[]` on error
    - `saveGoals(goals)`: `localStorage.setItem('fitness_goals', JSON.stringify(goals))` wrapped in try/catch; log warning on error
    - `validateGoal(formData)`: validate title (1–100 chars), targetValue (0.01–999999), currentValue (0–999999), unit (1–20 chars); return `{ valid, errors }`
    - `calcProgress(current, target)`: return `0` if `target === 0`; else `Math.min((current / target) * 100, 100)`
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.8_
  - [ ]* 8.2 Write property test for `calcProgress` range invariant
    - **Property 3: calcProgress always returns [0, 100] for valid inputs**
    - **Validates: Requirements 4.4**
    - Use `fc.float({ min: 0.01, max: 999999 })` × `fc.float({ min: 0, max: 999999 })`
    - Assert result is in `[0, 100]`
  - [ ]* 8.3 Write property test for `calcProgress` zero-target safety
    - **Property 4: calcProgress(0, 0) returns 0, no error**
    - **Validates: Requirements 4.4**
    - Assert `calcProgress(0, 0) === 0` and no exception is thrown
  - [ ]* 8.4 Write property test for goal persistence round-trip
    - **Property 5: Goal save/load round-trip preserves all fields**
    - **Validates: Requirements 4.2, 4.3**
    - Use `fc.record({ id: fc.uuid(), title: fc.string({minLength:1,maxLength:100}), targetValue: fc.float({min:0.01}), currentValue: fc.float({min:0}), unit: fc.string({minLength:1,maxLength:20}), completed: fc.boolean() })`
    - Assert loaded goal is deeply equal to saved goal
  - [ ]* 8.5 Write property test for `validateGoal` rejecting invalid inputs
    - **Property 6: validateGoal rejects any goal with at least one invalid field**
    - **Validates: Requirements 4.1, 4.8**
    - Generate goals with at least one field violating constraints; assert `valid === false`
  - [~] 8.6 Write `goals.js` module — CRUD and rendering
    - `addGoal(goal)`: append to goals array, call `saveGoals`, call `renderGoals`
    - `updateGoal(id, currentValue)`: find goal by id, update `currentValue` and `completed`, call `saveGoals`, call `renderGoals` (within 500ms)
    - `deleteGoal(id)`: remove from array, attempt `saveGoals` (ignore error), call `renderGoals`
    - `renderGoals(goals)`: clear `#goals-container`, create goal card DOM nodes with progress bar (`width` style = `calcProgress(current, target) + '%'`), completion indicator when `completed === true`
    - `init()`: call `loadGoals`, call `renderGoals`, attach form submit listener (validate → addGoal), attach update and delete listeners
    - _Requirements: 4.2, 4.3, 4.5, 4.6, 4.7_
  - [ ]* 8.7 Write unit tests for `goals.js`
    - Test `calcProgress` at 0%, 50%, 100%, >100% (capped)
    - Test `validateGoal` with valid input, empty title, zero target, negative current, oversized unit
    - Test `loadGoals` with corrupted localStorage returns `[]`
    - _Requirements: 4.1, 4.4, 4.8_

- [ ] 9. Implement `js/bmi.js`
  - [~] 9.1 Write `bmi.js` module
    - `validateInputs(height, weight)`: check numeric, height in [50, 300], weight in [10, 500]; return `{ valid, errors }`
    - `computeBMI(heightCm, weightKg)`: `Math.round((weightKg / (heightCm / 100) ** 2) * 10) / 10`
    - `getCategory(bmi)`: map to `{ label, cssClass }` per WHO thresholds (< 18.5, 18.5–24.9, 25.0–29.9, ≥ 30.0)
    - `init()`: attach form submit listener; on invalid: clear `#bmi-result`, show errors; on valid: compute, display result with category label and CSS class
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_
  - [ ]* 9.2 Write property test for BMI computation round-trip accuracy
    - **Property 1: BMI computation maps to exactly one category**
    - **Validates: Requirements 5.2, 5.3**
    - Use `fc.float({ min: 50, max: 300 })` × `fc.float({ min: 10, max: 500 })`
    - Assert `getCategory(computeBMI(h, w))` returns a non-null label that is one of the four valid strings
  - [ ]* 9.3 Write property test for BMI category coverage
    - **Property 2: getCategory returns one of four valid labels for any computed BMI**
    - **Validates: Requirements 5.3**
    - Use `fc.float({ min: 1, max: 100 })`
    - Assert returned label is exactly one of: "Underweight", "Normal weight", "Overweight", "Obese"
  - [ ]* 9.4 Write property test for BMI validation rejecting out-of-range inputs
    - **Property 10: validateInputs rejects all out-of-range inputs**
    - **Validates: Requirements 5.5, 5.6**
    - Use `fc.oneof(fc.float({ max: 49.9 }), fc.float({ min: 300.1 }), fc.constant(0), fc.constant(-1))` for height; similar for weight
    - Assert `valid === false` and `errors.length > 0`
  - [ ]* 9.5 Write unit tests for `bmi.js`
    - Test `computeBMI` with known values (e.g., 170 cm / 70 kg → 24.2)
    - Test `getCategory` at each WHO boundary (18.5, 25.0, 30.0)
    - Test `validateInputs` with boundary values (50, 300, 10, 500) and out-of-range values
    - _Requirements: 5.2, 5.3, 5.5_

- [~] 10. Write `js/main.js` entry point
  - Import and call `init()` for each module inside a `DOMContentLoaded` listener: `nav`, `workouts`, `exercises`, `goals`, `bmi`
  - _Requirements: 7.1_

- [~] 11. Checkpoint — wire everything together and verify
  - Open `index.html` in a browser (no build step needed) and confirm all sections render
  - Verify smooth scroll, sticky nav, hamburger toggle, workout/exercise modals, goal CRUD, BMI calculation all function end-to-end
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 12. Responsive design and accessibility pass
  - [~] 12.1 Verify and fix layout at 320px, 768px, and 1280px
    - Check for horizontal scrollbars, clipped content, overlapping elements at each breakpoint
    - Confirm hamburger menu appears below 768px and full nav appears at 768px+
    - _Requirements: 6.1, 6.2, 6.3_
  - [~] 12.2 Audit and fix keyboard accessibility
    - Tab through all interactive elements; confirm visible focus indicator on each
    - Confirm modal focus trap (Tab/Shift+Tab stays inside open modal)
    - Confirm Escape closes modals
    - _Requirements: 6.7_
  - [~] 12.3 Audit and fix ARIA and alt text
    - Add `alt` text to all informational images; set `alt=""` on decorative images
    - Add `aria-label` to all interactive elements without visible text labels
    - Confirm `aria-expanded` updates correctly on hamburger toggle
    - _Requirements: 6.4, 6.5_
  - [ ]* 12.4 Write unit tests for hamburger accessibility
    - Test `aria-expanded` is `"false"` on init, `"true"` after first click, `"false"` after second click
    - Test Enter and Space keydown on hamburger button trigger the same toggle
    - _Requirements: 6.4_

- [ ] 13. Performance verification
  - [~] 13.1 Add `width` and `height` attributes to all `<img>` elements in `index.html`
    - Verify no `<img>` is missing explicit dimensions
    - _Requirements: 7.4_
  - [ ]* 13.2 Write a timing assertion test
    - In a Vitest test, assert that `performance.now()` after calling all `init()` functions (with a mocked DOM) completes in under 100ms (proxy for fast initialization)
    - _Requirements: 7.2_

- [~] 14. Final checkpoint — run full test suite
  - Run `npx vitest --run` and confirm all tests pass with no failures
  - Ensure all tests pass, ask the user if questions arise.

---

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Checkpoints (tasks 11 and 14) ensure incremental validation
- Property tests (Properties 1–10) validate universal correctness properties using fast-check
- Unit tests validate specific examples and boundary conditions
- Vitest and fast-check are `devDependencies` only — they are never bundled into the delivered static files, satisfying Requirement 7.3

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["2.1"] },
    { "id": 1, "tasks": ["3.1", "3.2", "3.3", "3.4", "3.5"] },
    { "id": 2, "tasks": ["4.1"] },
    { "id": 3, "tasks": ["4.2", "4.3", "4.4", "4.5", "4.6"] },
    { "id": 4, "tasks": ["5.1", "6.1", "7.1", "8.1", "9.1"] },
    { "id": 5, "tasks": ["5.2", "6.2", "6.3", "7.2", "7.3", "7.4", "8.2", "8.3", "8.4", "8.5", "9.2", "9.3", "9.4", "9.5"] },
    { "id": 6, "tasks": ["8.6"] },
    { "id": 7, "tasks": ["8.7"] },
    { "id": 8, "tasks": ["12.1", "12.2", "12.3", "13.1"] },
    { "id": 9, "tasks": ["12.4", "13.2"] }
  ]
}
```
