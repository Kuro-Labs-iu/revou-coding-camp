# Requirements Document

## Introduction

A static fitness website built with HTML, CSS, and JavaScript (no frameworks). The site serves as a fitness hub where users can explore workout programs, track their fitness goals, browse exercise libraries, and access motivational content — all within a single-page or multi-page static web app that runs entirely in the browser.

## Glossary

- **Website**: The static fitness web application delivered as HTML/CSS/JS files
- **User**: A visitor browsing the fitness website in a web browser
- **Workout_Program**: A structured collection of exercises grouped by goal (e.g., weight loss, muscle gain, endurance)
- **Exercise**: A single physical activity with a name, description, muscle group, and instructions
- **Exercise_Library**: The browsable, searchable collection of all exercises on the site
- **Goal_Tracker**: The client-side tool that lets users set and monitor personal fitness goals using localStorage
- **BMI_Calculator**: The interactive tool that computes Body Mass Index from user-provided height and weight
- **Navigation**: The site-wide header and menu system for moving between sections
- **Hero_Section**: The prominent landing area at the top of the homepage with a call-to-action
- **localStorage**: The browser's built-in key-value storage used to persist user data without a backend

---

## Requirements

### Requirement 1: Homepage and Hero Section

**User Story:** As a user, I want to land on an engaging homepage, so that I immediately understand the site's purpose and am motivated to explore further.

#### Acceptance Criteria

1. THE Website SHALL display a Hero_Section on the homepage containing a headline (1–100 characters, non-empty), a subheadline (1–200 characters, non-empty), and at least one call-to-action button with a visible text label.
2. WHEN the call-to-action button is clicked, THE Website SHALL scroll the user to the relevant section using an animated scroll transition rather than an instant jump.
3. THE Website SHALL display a navigation bar with links to all major sections: Home, Workouts, Exercises, Goal Tracker, and BMI Calculator.
4. WHEN the scroll position is greater than 0 pixels from the top of the page, THE Navigation SHALL remain fixed at the top of the viewport; IF fixed positioning cannot be applied, THEN THE Navigation SHALL fall back to static positioning at the top of the document.
5. THE Website SHALL display a footer containing the site name, a description of no more than 160 characters, and navigation links to the same sections defined in criterion 3.

---

### Requirement 2: Workout Programs Section

**User Story:** As a user, I want to browse workout programs, so that I can find a structured plan that matches my fitness goal.

#### Acceptance Criteria

1. THE Website SHALL display at least three Workout_Programs, each with a title, goal category, difficulty level (one of: Beginner, Intermediate, Advanced), duration estimate in minutes (a whole number between 1 and 300), and a description of no more than 150 characters.
2. WHEN a user clicks on a Workout_Program card, THE Website SHALL display the full list of exercises included in that program in a modal or expanded view.
3. THE Website SHALL display each Workout_Program as a card that includes an icon or image representing the goal category, and each card SHALL be visually distinguishable from adjacent cards by border, background color, or shadow.
4. WHEN a user selects a difficulty filter, THE Website SHALL display only the Workout_Programs matching the selected difficulty level.
5. IF no Workout_Programs match the selected difficulty filter, THEN THE Website SHALL display a "No programs found" message in place of the program cards.

---

### Requirement 3: Exercise Library

**User Story:** As a user, I want to browse and search exercises, so that I can learn how to perform specific movements correctly.

#### Acceptance Criteria

1. THE Exercise_Library SHALL display at least ten exercises, each with a name, targeted muscle group, difficulty level, equipment required, and step-by-step instructions.
2. WHEN a user types in the search input, THE Exercise_Library SHALL perform a case-insensitive partial match against each exercise's name and muscle group, and SHALL update the displayed results within 300ms of the last keystroke.
3. WHEN a user selects a muscle group filter, THE Exercise_Library SHALL display only exercises targeting that muscle group; IF a search term is also active, THEN THE Exercise_Library SHALL display only exercises that satisfy both the search term and the muscle group filter simultaneously.
4. WHEN a user clicks on an exercise card, THE Website SHALL display a modal or expanded view containing the exercise's name, targeted muscle group, difficulty level, equipment required, and step-by-step instructions, with a clearly labeled close or dismiss control.
5. IF the active search term or muscle group filter matches no exercises, THEN THE Exercise_Library SHALL display a "No exercises found" message in place of the exercise cards.

---

### Requirement 4: Goal Tracker

**User Story:** As a user, I want to set and track my fitness goals, so that I can stay motivated and monitor my progress over time.

#### Acceptance Criteria

1. WHEN a user submits the goal creation form, THE Goal_Tracker SHALL accept a goal title (1–100 characters), a target value (a positive number between 0.01 and 999999), a current value (a non-negative number between 0 and 999999), and a unit of measurement (1–20 characters), and SHALL reject the submission with a descriptive error message if any field fails these constraints.
2. WHEN a user saves a valid goal, THE Goal_Tracker SHALL persist the goal data to localStorage so it survives page refreshes.
3. WHEN the page loads, THE Goal_Tracker SHALL read all previously saved goals from localStorage and display them.
4. THE Goal_Tracker SHALL display each goal with a visual progress bar calculated as (current value / target value) × 100%, capped at 100%; IF the target value is zero, THEN THE Goal_Tracker SHALL display the progress bar at 0% and SHALL NOT perform a division operation.
5. WHEN a user updates the current value of a goal, THE Goal_Tracker SHALL recalculate and re-render the progress bar within 500ms of the update being confirmed.
6. WHEN a user deletes a goal, THE Goal_Tracker SHALL remove it from the display; IF the localStorage removal fails due to browser restrictions or storage errors, THEN THE Goal_Tracker SHALL remove the goal from the display regardless, accepting that the goal may reappear on the next page refresh.
7. IF the current value equals or exceeds the target value, THEN THE Goal_Tracker SHALL mark the goal as completed with a distinct visual indicator; WHEN the current value is subsequently updated to be less than the target value, THE Goal_Tracker SHALL remove the completion indicator.
8. IF a user attempts to save a goal with a target value of zero or a negative number, THEN THE Goal_Tracker SHALL display a descriptive validation error and SHALL NOT save the goal.

---

### Requirement 5: BMI Calculator

**User Story:** As a user, I want to calculate my BMI, so that I can understand my current body composition category.

#### Acceptance Criteria

1. THE BMI_Calculator SHALL accept height (in centimeters, up to one decimal place) and weight (in kilograms, up to one decimal place) as numeric inputs from the user.
2. WHEN the user submits the BMI form with valid inputs, THE BMI_Calculator SHALL compute BMI using the formula: weight (kg) / (height (m))² and display the result rounded to one decimal place.
3. WHEN a BMI result is displayed, THE BMI_Calculator SHALL show the corresponding WHO category label: Underweight (BMI < 18.5), Normal weight (18.5 ≤ BMI ≤ 24.9), Overweight (25.0 ≤ BMI ≤ 29.9), or Obese (BMI ≥ 30.0).
4. WHEN a BMI result is displayed, THE BMI_Calculator SHALL apply a distinct visual indicator (such as a color, icon, or badge) to differentiate each WHO category from the others.
5. IF the user submits the form with a non-numeric, zero, negative, or out-of-range value for height (outside 50–300 cm) or weight (outside 10–500 kg), THEN THE BMI_Calculator SHALL display a descriptive validation error message identifying the invalid field.
6. IF the user submits the form with invalid inputs, THEN THE BMI_Calculator SHALL NOT compute or display a BMI result; IF a BMI result from a previous valid submission is currently displayed, THEN THE BMI_Calculator SHALL clear that result before showing the validation error.

---

### Requirement 6: Responsive Design and Accessibility

**User Story:** As a user, I want the website to work well on any device, so that I can access it from my phone, tablet, or desktop.

#### Acceptance Criteria

1. THE Website SHALL render without horizontal scrollbars, clipped content, or overlapping elements, and all interactive elements SHALL remain operable, at viewport widths of 320px, 768px, and 1280px.
2. THE Website SHALL use a mobile-first CSS layout, adapting from a single-column layout on small screens to a multi-column layout on screens 768px and wider.
3. IF the viewport width is less than 768px, THEN THE Navigation SHALL collapse and display a hamburger menu icon in place of the full navigation link list.
4. WHEN the hamburger menu icon is clicked or activated via the Enter or Space key, THE Navigation SHALL toggle the visibility of the navigation links and SHALL update the icon's aria-expanded attribute to reflect the current open or closed state.
5. THE Website SHALL provide descriptive alt text for all informational images; decorative images SHALL use an empty alt attribute (alt=""). All interactive elements that lack visible text labels SHALL have an aria-label attribute.
6. THE Website SHALL achieve a color contrast ratio of at least 4.5:1 between text and background for body text, and at least 3:1 for large text (18pt or 14pt bold and above), in compliance with WCAG 2.1 AA.
7. THE Website SHALL be fully operable using a keyboard alone; all interactive elements SHALL be reachable via the Tab key and SHALL display a visible focus indicator when focused.

---

### Requirement 7: Performance and Static Delivery

**User Story:** As a user, I want the website to load quickly, so that I am not kept waiting before I can start using it.

#### Acceptance Criteria

1. THE Website SHALL be delivered as static files (HTML, CSS, JS) with no server-side rendering, backend dependencies, or build step required to serve the files.
2. IF the user's connection speed is at least 10 Mbps, THEN THE Website SHALL reach a state where all page content is rendered and all event listeners are attached within 3 seconds of navigation start, as measured from the browser's navigation timing API.
3. THE Website SHALL use no external JavaScript frameworks or CSS frameworks; all functionality SHALL be implemented in vanilla HTML, CSS, and JavaScript.
4. WHERE images are used, THE Website SHALL include width and height attributes on all `<img>` elements to prevent layout shift during load.
