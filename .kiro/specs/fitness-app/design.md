# Design Document: Fitness App

## Overview

The fitness app is a fully static website delivered as plain HTML, CSS, and JavaScript files — no build step, no server-side rendering, no external frameworks. All functionality runs in the browser. The site is organized as a single HTML page with distinct sections (or optionally multiple HTML pages sharing a common header/footer), covering a hero landing area, workout programs, exercise library, goal tracker, and BMI calculator.

### Key Design Decisions

- **No frameworks**: Vanilla JS, CSS, and HTML only. This keeps the bundle size minimal, eliminates dependency management, and satisfies Requirement 7.3.
- **Single-page layout**: All sections live in one `index.html` file. Navigation links use anchor scrolling (`#section-id`). This avoids page-load latency between sections and simplifies deployment.
- **localStorage for persistence**: Goal data is stored client-side using `localStorage`. No backend is needed.
- **Mobile-first CSS**: Styles are written for small screens first, with `min-width` media queries layering in wider-screen layouts.
- **Data as JS constants**: Workout programs and exercises are defined as JavaScript arrays/objects in a `data.js` file. This keeps content editable without touching layout code.

---

## Architecture

The site is structured as a set of static files served from any web server or opened directly from the filesystem.

```
fitness-app/
├── index.html          # Single HTML page with all sections
├── css/
│   ├── reset.css       # Minimal CSS reset / normalize
│   ├── base.css        # Typography, color variables, global styles
│   ├── layout.css      # Grid/flex layout, responsive breakpoints
│   ├── components.css  # Cards, modals, buttons, forms, progress bars
│   └── sections.css    # Section-specific styles (hero, workouts, etc.)
├── js/
│   ├── data.js         # Static data: workout programs, exercises
│   ├── nav.js          # Sticky nav, hamburger menu, smooth scroll
│   ├── workouts.js     # Workout card rendering, difficulty filter, modal
│   ├── exercises.js    # Exercise card rendering, search, filter, modal
│   ├── goals.js        # Goal CRUD, localStorage, progress bar
│   ├── bmi.js          # BMI calculation, validation, WHO category display
│   └── main.js         # Entry point: initializes all modules on DOMContentLoaded
└── assets/
    └── images/         # Icons and images with explicit width/height attributes
```

### Module Interaction

```mermaid
graph TD
    HTML[index.html] --> main[main.js]
    main --> nav[nav.js]
    main --> workouts[workouts.js]
    main --> exercises[exercises.js]
    main --> goals[goals.js]
    main --> bmi[bmi.js]
    workouts --> data[data.js]
    exercises --> data
    goals --> LS[(localStorage)]
```

Each JS module is a self-contained IIFE or ES module that exposes an `init()` function. `main.js` calls each `init()` after `DOMContentLoaded`.

---

## Components and Interfaces

### Navigation (`nav.js`)

**Responsibilities**: Sticky positioning on scroll, hamburger toggle on mobile, smooth-scroll on anchor clicks.

```js
// Public interface
nav.init()  // Attaches scroll listener, hamburger click/keydown listener
```

- Adds `nav--sticky` class to `<header>` when `window.scrollY > 0`.
- Hamburger button toggles `.nav__menu--open` on the `<ul>` and updates `aria-expanded`.
- Anchor `<a href="#section">` clicks call `element.scrollIntoView({ behavior: 'smooth' })`.

### Workout Programs (`workouts.js`)

**Responsibilities**: Render program cards from data, filter by difficulty, show detail modal.

```js
workouts.init()  // Renders all cards, attaches filter and card-click listeners
```

- `renderCards(programs)` — clears container, creates card DOM nodes, appends them.
- `filterByDifficulty(level)` — filters `PROGRAMS` array, calls `renderCards`. Shows "No programs found" if result is empty.
- `openModal(program)` — populates and shows the program detail modal.
- `closeModal()` — hides modal, restores focus to the triggering card.

### Exercise Library (`exercises.js`)

**Responsibilities**: Render exercise cards, debounced search, muscle group filter, detail modal.

```js
exercises.init()  // Renders all cards, attaches search input and filter listeners
```

- `renderCards(exercises)` — clears container, creates card DOM nodes.
- `applyFilters()` — reads current search term and selected muscle group, filters `EXERCISES` array, calls `renderCards`. Shows "No exercises found" if empty.
- Search input listener uses a 300ms debounce (satisfies Requirement 3.2).
- `openModal(exercise)` — populates and shows the exercise detail modal.

### Goal Tracker (`goals.js`)

**Responsibilities**: Goal CRUD, localStorage persistence, progress bar rendering, completion state.

```js
goals.init()  // Loads goals from localStorage, renders them, attaches form/delete listeners
```

- `loadGoals()` → `Goal[]` — reads and parses `localStorage.getItem('fitness_goals')`.
- `saveGoals(goals)` — serializes and writes to localStorage; catches storage errors.
- `validateGoal(formData)` → `{ valid: boolean, errors: string[] }` — validates all fields.
- `addGoal(goal)` — appends to goals array, saves, re-renders.
- `updateGoal(id, currentValue)` — finds goal by id, updates value, saves, re-renders within 500ms.
- `deleteGoal(id)` — removes from array, attempts localStorage save (ignores error per Req 4.6), re-renders.
- `calcProgress(current, target)` → `number` — returns `Math.min((current / target) * 100, 100)`. Returns `0` if `target === 0`.
- `renderGoals(goals)` — clears container, creates goal card DOM nodes with progress bars.

### BMI Calculator (`bmi.js`)

**Responsibilities**: Input validation, BMI computation, WHO category display.

```js
bmi.init()  // Attaches form submit listener
```

- `validateInputs(height, weight)` → `{ valid: boolean, errors: string[] }` — checks numeric, range (height 50–300 cm, weight 10–500 kg).
- `computeBMI(heightCm, weightKg)` → `number` — returns `weightKg / (heightCm / 100) ** 2`, rounded to 1 decimal.
- `getCategory(bmi)` → `{ label: string, cssClass: string }` — maps BMI to WHO category.
- On invalid submit: clears previous result, shows error messages (Req 5.6).
- On valid submit: computes BMI, displays result with category label and visual indicator.

### Modal Component (shared)

Both workouts and exercises use a shared modal pattern:

- A single `<dialog>` element (or `<div role="dialog" aria-modal="true">`) per section.
- `openModal(data)` populates content and calls `modal.showModal()` (or sets `display: flex`).
- `closeModal()` hides modal and returns focus to the element that opened it.
- Clicking the backdrop or pressing Escape closes the modal.
- Focus is trapped inside the modal while open (keyboard accessibility, Req 6.7).

---

## Data Models

### WorkoutProgram

```js
/**
 * @typedef {Object} WorkoutProgram
 * @property {string}   id          - Unique identifier (e.g., "wp-001")
 * @property {string}   title       - Program name
 * @property {string}   goal        - Goal category (e.g., "Weight Loss", "Muscle Gain")
 * @property {'Beginner'|'Intermediate'|'Advanced'} difficulty
 * @property {number}   duration    - Duration in minutes (1–300)
 * @property {string}   description - Max 150 characters
 * @property {string}   image       - Path to icon/image asset
 * @property {string[]} exerciseIds - Array of Exercise ids included in this program
 */
```

### Exercise

```js
/**
 * @typedef {Object} Exercise
 * @property {string}   id           - Unique identifier (e.g., "ex-001")
 * @property {string}   name         - Exercise name
 * @property {string}   muscleGroup  - Targeted muscle group (e.g., "Chest", "Legs")
 * @property {'Beginner'|'Intermediate'|'Advanced'} difficulty
 * @property {string}   equipment    - Equipment required (e.g., "None", "Barbell")
 * @property {string[]} instructions - Ordered array of step-by-step instruction strings
 */
```

### Goal

```js
/**
 * @typedef {Object} Goal
 * @property {string} id           - UUID or timestamp-based unique id
 * @property {string} title        - Goal title (1–100 chars)
 * @property {number} targetValue  - Target value (0.01–999999)
 * @property {number} currentValue - Current value (0–999999)
 * @property {string} unit         - Unit of measurement (1–20 chars)
 * @property {boolean} completed   - True when currentValue >= targetValue
 */
```

### BMI Result (transient, not persisted)

```js
/**
 * @typedef {Object} BMIResult
 * @property {number} bmi       - Computed BMI rounded to 1 decimal
 * @property {string} category  - WHO category label
 * @property {string} cssClass  - CSS class for visual indicator
 */
```

### localStorage Schema

```
Key:   "fitness_goals"
Value: JSON.stringify(Goal[])
```

Goals are stored as a JSON array. On load, the array is parsed; on any mutation, the full array is re-serialized and written back.

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: BMI Computation Round-Trip Accuracy

*For any* valid height (50–300 cm) and weight (10–500 kg), computing BMI using `weight / (height/100)²` and rounding to one decimal place SHALL produce a result that, when the WHO category boundaries are applied, maps to exactly one category label.

**Validates: Requirements 5.2, 5.3**

---

### Property 2: BMI Category Coverage

*For any* BMI value computed from valid inputs, the `getCategory` function SHALL return a non-null category label that is one of: "Underweight", "Normal weight", "Overweight", or "Obese" — with no gaps or overlaps in the boundary conditions (< 18.5, 18.5–24.9, 25.0–29.9, ≥ 30.0).

**Validates: Requirements 5.3**

---

### Property 3: Goal Progress Calculation Invariant

*For any* goal with a positive target value and a non-negative current value, `calcProgress(current, target)` SHALL return a value in the closed interval [0, 100]; it SHALL never return a value greater than 100 regardless of how large `currentValue` is relative to `targetValue`.

**Validates: Requirements 4.4**

---

### Property 4: Goal Progress Zero-Target Safety

*For any* goal where `targetValue` is zero, `calcProgress(0, 0)` SHALL return exactly 0 and SHALL NOT throw a division-by-zero error or return `Infinity` or `NaN`.

**Validates: Requirements 4.4**

---

### Property 5: Goal Persistence Round-Trip

*For any* valid goal object, saving it to localStorage via `saveGoals` and then loading it back via `loadGoals` SHALL produce an array containing a goal that is deeply equal to the original (same id, title, targetValue, currentValue, unit, completed).

**Validates: Requirements 4.2, 4.3**

---

### Property 6: Goal Validation Rejects Invalid Inputs

*For any* goal form submission where at least one field violates its constraints (title empty or > 100 chars, targetValue ≤ 0 or > 999999, currentValue < 0 or > 999999, unit empty or > 20 chars), `validateGoal` SHALL return `{ valid: false }` and the goal SHALL NOT be added to the goals array.

**Validates: Requirements 4.1, 4.8**

---

### Property 7: Exercise Search Filter Correctness

*For any* search term and exercise dataset, every exercise returned by `applyFilters` SHALL contain the search term (case-insensitive) in either its `name` or `muscleGroup` field; no exercise that does not match SHALL appear in the results.

**Validates: Requirements 3.2, 3.3**

---

### Property 8: Combined Search and Muscle Group Filter

*For any* combination of a non-empty search term and a selected muscle group, every exercise returned by `applyFilters` SHALL satisfy BOTH conditions simultaneously — matching the search term AND belonging to the selected muscle group.

**Validates: Requirements 3.3**

---

### Property 9: Workout Difficulty Filter Correctness

*For any* selected difficulty level, every workout program returned by `filterByDifficulty` SHALL have a `difficulty` field exactly equal to the selected level; no program with a different difficulty SHALL appear in the results.

**Validates: Requirements 2.4**

---

### Property 10: BMI Validation Rejects Out-of-Range Inputs

*For any* height outside [50, 300] cm or weight outside [10, 500] kg (including zero, negative, and non-numeric values), `validateInputs` SHALL return `{ valid: false }` with a non-empty errors array identifying the invalid field, and no BMI result SHALL be computed or displayed.

**Validates: Requirements 5.5, 5.6**

---

## Error Handling

### Input Validation Errors

All user-facing forms (Goal Tracker, BMI Calculator) validate inputs before processing:

- Errors are displayed inline, adjacent to the offending field, using `role="alert"` so screen readers announce them.
- The form is not submitted / data is not saved when validation fails.
- Previous results (e.g., a prior BMI result) are cleared when a new invalid submission occurs (Req 5.6).

### localStorage Errors

- `saveGoals` wraps `localStorage.setItem` in a `try/catch`. On failure, the in-memory goals array is still updated and re-rendered (Req 4.6).
- `loadGoals` wraps `JSON.parse` in a `try/catch`. On parse failure (corrupted data), it returns an empty array and logs a warning to the console.

### Empty State Handling

- Workout filter with no matches → renders a `<p class="empty-state">No programs found</p>` (Req 2.5).
- Exercise search/filter with no matches → renders a `<p class="empty-state">No exercises found</p>` (Req 3.5).

### Modal Accessibility Errors

- If `<dialog>` is not supported by the browser, the modal falls back to a `<div role="dialog" aria-modal="true">` with manual focus trapping via a `keydown` listener that intercepts Tab and Shift+Tab.

### Navigation Fallback

- If `position: sticky` is not supported, the navigation falls back to `position: static` at the top of the document (Req 1.4). This is handled purely in CSS with a `@supports` block.

---

## Testing Strategy

### Overview

This project uses a dual testing approach:
- **Unit / example-based tests**: Verify specific behaviors, edge cases, and error conditions for pure functions.
- **Property-based tests**: Verify universal properties across a wide range of generated inputs for the core logic functions.

The test runner is **[Vitest](https://vitest.dev/)** (zero-config, browser-compatible, supports both unit and property tests). Property-based testing uses **[fast-check](https://fast-check.io/)** (the leading JS/TS property-based testing library).

> Note: Vitest and fast-check are dev dependencies only. They are not bundled into the delivered static site and do not violate Requirement 7.3 (no external JS frameworks in the delivered product).

### Unit Tests

Unit tests cover:

| Module | What is tested |
|---|---|
| `bmi.js` | `validateInputs` with boundary values; `computeBMI` with known inputs; `getCategory` at each WHO boundary |
| `goals.js` | `validateGoal` with valid and invalid field combinations; `calcProgress` at 0%, 50%, 100%, >100%; `loadGoals` with corrupted localStorage |
| `workouts.js` | `filterByDifficulty` with each level and with no matches |
| `exercises.js` | `applyFilters` with search only, filter only, and combined; empty results |
| `nav.js` | Hamburger toggle updates `aria-expanded`; smooth scroll is called on anchor click |

### Property-Based Tests

Each property test runs a minimum of **100 iterations** with randomly generated inputs.

Each test is tagged with a comment in the format:
`// Feature: fitness-app, Property N: <property text>`

| Property | Test Description | Generator |
|---|---|---|
| Property 1 | BMI computation maps to exactly one category | `fc.float({ min: 50, max: 300 })` × `fc.float({ min: 10, max: 500 })` |
| Property 2 | `getCategory` returns one of four valid labels for any computed BMI | `fc.float({ min: 1, max: 100 })` (full BMI range) |
| Property 3 | `calcProgress` always returns [0, 100] for valid inputs | `fc.float({ min: 0.01 })` × `fc.float({ min: 0 })` |
| Property 4 | `calcProgress(0, 0)` returns 0, no error | Constant inputs |
| Property 5 | Goal save/load round-trip preserves all fields | `fc.record({ id, title, targetValue, currentValue, unit, completed })` |
| Property 6 | `validateGoal` rejects any goal with at least one invalid field | Generators for each invalid field variant |
| Property 7 | Exercise search returns only matching exercises | `fc.string()` × `fc.array(exerciseArbitrary)` |
| Property 8 | Combined search + muscle group filter satisfies both conditions | `fc.string()` × `fc.constantFrom(...muscleGroups)` × `fc.array(exerciseArbitrary)` |
| Property 9 | Difficulty filter returns only matching programs | `fc.constantFrom('Beginner', 'Intermediate', 'Advanced')` × `fc.array(programArbitrary)` |
| Property 10 | `validateInputs` rejects all out-of-range inputs | `fc.oneof(fc.float({ max: 49.9 }), fc.float({ min: 300.1 }), fc.constant(0), fc.constant(-1))` |

### Accessibility and Responsive Tests

- **Manual testing** with keyboard-only navigation across all interactive elements.
- **axe-core** (browser extension or `@axe-core/cli`) for automated WCAG 2.1 AA checks.
- **Browser DevTools** responsive mode at 320px, 768px, and 1280px to verify no horizontal overflow.
- **Color contrast** verified with the WebAIM Contrast Checker against the chosen color palette.

### Performance Tests

- **Chrome DevTools Lighthouse** audit targeting Performance score ≥ 90.
- **Navigation Timing API** manual check: `performance.timing.loadEventEnd - performance.timing.navigationStart < 3000` on a throttled 10 Mbps connection.
- All `<img>` elements verified to have explicit `width` and `height` attributes (prevents CLS).
