/**
 * @fileoverview Static data for the Fitness App.
 * Contains workout programs and exercises used throughout the site.
 */

/**
 * @typedef {Object} WorkoutProgram
 * @property {string}   id          - Unique identifier
 * @property {string}   title       - Program name
 * @property {string}   goal        - Goal category
 * @property {'Beginner'|'Intermediate'|'Advanced'} difficulty
 * @property {number}   duration    - Duration in minutes (1–300)
 * @property {string}   description - Max 150 characters
 * @property {string}   image       - Path to icon/image asset
 * @property {string[]} exerciseIds - Array of Exercise ids included in this program
 */

/**
 * @typedef {Object} Exercise
 * @property {string}   id           - Unique identifier
 * @property {string}   name         - Exercise name
 * @property {string}   muscleGroup  - Targeted muscle group
 * @property {'Beginner'|'Intermediate'|'Advanced'} difficulty
 * @property {string}   equipment    - Equipment required
 * @property {string[]} instructions - Ordered step-by-step instructions
 */

/** @type {WorkoutProgram[]} */
export const PROGRAMS = [
  {
    id: 'wp-001',
    title: 'Fat Burn Kickstart',
    goal: 'Weight Loss',
    difficulty: 'Beginner',
    duration: 30,
    description: 'A gentle full-body circuit designed to boost metabolism and burn calories with minimal equipment.',
    image: 'assets/images/weight-loss.svg',
    exerciseIds: ['ex-001', 'ex-002', 'ex-003', 'ex-004'],
  },
  {
    id: 'wp-002',
    title: 'Strength Builder',
    goal: 'Muscle Gain',
    difficulty: 'Intermediate',
    duration: 60,
    description: 'A progressive resistance program targeting all major muscle groups to build lean muscle mass.',
    image: 'assets/images/muscle-gain.svg',
    exerciseIds: ['ex-005', 'ex-006', 'ex-007', 'ex-008'],
  },
  {
    id: 'wp-003',
    title: 'Endurance Challenge',
    goal: 'Endurance',
    difficulty: 'Advanced',
    duration: 90,
    description: 'High-intensity intervals and sustained cardio sets to push your aerobic capacity to the limit.',
    image: 'assets/images/endurance.svg',
    exerciseIds: ['ex-001', 'ex-003', 'ex-009', 'ex-010'],
  },
  {
    id: 'wp-004',
    title: 'Core & Flexibility',
    goal: 'Flexibility',
    difficulty: 'Beginner',
    duration: 25,
    description: 'Targeted core strengthening paired with dynamic stretches to improve posture and mobility.',
    image: 'assets/images/flexibility.svg',
    exerciseIds: ['ex-002', 'ex-004', 'ex-009', 'ex-010'],
  },
];

/** @type {Exercise[]} */
export const EXERCISES = [
  {
    id: 'ex-001',
    name: 'Jumping Jacks',
    muscleGroup: 'Full Body',
    difficulty: 'Beginner',
    equipment: 'None',
    instructions: [
      'Stand upright with your feet together and arms at your sides.',
      'Jump and simultaneously spread your feet shoulder-width apart while raising your arms overhead.',
      'Jump again to return to the starting position.',
      'Repeat at a steady pace for the desired number of repetitions.',
    ],
  },
  {
    id: 'ex-002',
    name: 'Plank',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    equipment: 'None',
    instructions: [
      'Start in a push-up position with your forearms on the floor, elbows directly under your shoulders.',
      'Keep your body in a straight line from head to heels.',
      'Engage your core and glutes; avoid letting your hips sag or rise.',
      'Hold the position for the target duration, breathing steadily.',
    ],
  },
  {
    id: 'ex-003',
    name: 'Burpees',
    muscleGroup: 'Full Body',
    difficulty: 'Intermediate',
    equipment: 'None',
    instructions: [
      'Stand with feet shoulder-width apart.',
      'Drop into a squat and place your hands on the floor in front of you.',
      'Jump your feet back into a push-up position.',
      'Perform one push-up (optional for beginners).',
      'Jump your feet back toward your hands.',
      'Explosively jump upward with arms overhead.',
    ],
  },
  {
    id: 'ex-004',
    name: 'Cat-Cow Stretch',
    muscleGroup: 'Back',
    difficulty: 'Beginner',
    equipment: 'None',
    instructions: [
      'Start on all fours with wrists under shoulders and knees under hips.',
      'Inhale: drop your belly toward the floor, lift your head and tailbone (Cow).',
      'Exhale: round your spine toward the ceiling, tuck your chin and pelvis (Cat).',
      'Flow between the two positions for the desired number of repetitions.',
    ],
  },
  {
    id: 'ex-005',
    name: 'Barbell Squat',
    muscleGroup: 'Legs',
    difficulty: 'Intermediate',
    equipment: 'Barbell',
    instructions: [
      'Position the barbell on your upper traps and step back from the rack.',
      'Stand with feet slightly wider than shoulder-width, toes turned out slightly.',
      'Brace your core, then bend your knees and hips to lower until thighs are parallel to the floor.',
      'Drive through your heels to return to the starting position.',
      'Keep your chest up and knees tracking over your toes throughout.',
    ],
  },
  {
    id: 'ex-006',
    name: 'Bench Press',
    muscleGroup: 'Chest',
    difficulty: 'Intermediate',
    equipment: 'Barbell, Bench',
    instructions: [
      'Lie flat on the bench with eyes under the bar; grip the bar slightly wider than shoulder-width.',
      'Unrack the bar and hold it directly above your chest with arms fully extended.',
      'Lower the bar to your mid-chest in a controlled manner.',
      'Press the bar back up to the starting position, fully extending your arms.',
      'Keep your feet flat on the floor and back slightly arched throughout.',
    ],
  },
  {
    id: 'ex-007',
    name: 'Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    equipment: 'Barbell',
    instructions: [
      'Stand with feet hip-width apart, barbell over mid-foot.',
      'Hinge at the hips and bend your knees to grip the bar just outside your legs.',
      'Flatten your back, brace your core, and take a deep breath.',
      'Drive through your heels and extend your hips and knees simultaneously to lift the bar.',
      'Stand tall at the top, then hinge back down to lower the bar with control.',
    ],
  },
  {
    id: 'ex-008',
    name: 'Dumbbell Shoulder Press',
    muscleGroup: 'Shoulders',
    difficulty: 'Intermediate',
    equipment: 'Dumbbells',
    instructions: [
      'Sit on a bench with back support, holding a dumbbell in each hand at shoulder height.',
      'Palms should face forward and elbows at roughly 90 degrees.',
      'Press the dumbbells upward until your arms are fully extended overhead.',
      'Lower the dumbbells back to shoulder height in a controlled motion.',
      'Keep your core engaged and avoid arching your lower back.',
    ],
  },
  {
    id: 'ex-009',
    name: 'Mountain Climbers',
    muscleGroup: 'Core',
    difficulty: 'Intermediate',
    equipment: 'None',
    instructions: [
      'Start in a high plank position with hands directly under your shoulders.',
      'Drive your right knee toward your chest, then quickly switch legs.',
      'Alternate legs in a running motion while keeping your hips level.',
      'Maintain a tight core and steady breathing throughout.',
    ],
  },
  {
    id: 'ex-010',
    name: 'Hip Flexor Stretch',
    muscleGroup: 'Legs',
    difficulty: 'Beginner',
    equipment: 'None',
    instructions: [
      'Kneel on your right knee with your left foot forward, forming a 90-degree angle.',
      'Shift your weight forward until you feel a stretch in the front of your right hip.',
      'Keep your torso upright and core engaged.',
      'Hold for 20–30 seconds, then switch sides.',
    ],
  },
  {
    id: 'ex-011',
    name: 'Pull-Up',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    equipment: 'Pull-Up Bar',
    instructions: [
      'Hang from a pull-up bar with an overhand grip, hands slightly wider than shoulder-width.',
      'Engage your core and pull your shoulder blades down and back.',
      'Pull your body upward until your chin clears the bar.',
      'Lower yourself back to a full hang in a controlled manner.',
    ],
  },
];
