import { Exercise, MuscleGroup, EquipmentType } from '../types';

export const EXERCISE_DATABASE: Exercise[] = [
  // CHEST
  {
    id: 'barbell_bench_press',
    name: 'Barbell Bench Press',
    category: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Barbell',
    instructions: 'Lie on the flat bench with eyes under the bar. Grip slightly wider than shoulder-width, plant feet firmly, retract scapula, lower bar with control to mid-chest, and press explosively while maintaining bar path.',
    tips: ['Keep wrists stacked over forearms', 'Maintain a slight arch in lower back', 'Drive through your heels']
  },
  {
    id: 'incline_dumbbell_press',
    name: 'Incline Dumbbell Press',
    category: 'Chest',
    secondaryMuscles: ['Shoulders', 'Triceps'],
    equipment: 'Dumbbell',
    instructions: 'Set bench to 30 degrees. Hold dumbbells at shoulder level with wrists neutral. Press upward in a slight arc until arms are extended, then slowly lower back down.',
    tips: ['Keep bench at 30-45 degrees max', 'Do not bounce dumbbells together at the top', 'Control eccentric for 2-3 seconds']
  },
  {
    id: 'cable_chest_flyes',
    name: 'Cable Chest Flyes',
    category: 'Chest',
    secondaryMuscles: ['Shoulders'],
    equipment: 'Cable',
    instructions: 'Set pulleys at chest height. Take a step forward in a staggered stance, slight bend in elbows, and hug arms forward focusing on maximum chest contraction.',
    tips: ['Maintain constant elbow angle', 'Squeeze chest hard for 1 second at peak', 'Feel the stretch across pectorals']
  },
  {
    id: 'chest_dips',
    name: 'Chest Dips',
    category: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Bodyweight',
    instructions: 'Grip parallel bars, lean forward at a 30-degree angle, flare elbows slightly, lower down until upper arms are parallel to the floor, and press back up.',
    tips: ['Lean torso forward to emphasize chest over triceps', 'Do not drop too deep if shoulder mobility is limited']
  },
  {
    id: 'dumbbell_pullover',
    name: 'Dumbbell Pullover',
    category: 'Chest',
    secondaryMuscles: ['Back', 'Triceps'],
    equipment: 'Dumbbell',
    instructions: 'Lie perpendicular across a flat bench with shoulders supported. Lower dumbbell back overhead in an arc, feeling deep stretch in ribcage and serratus, then pull back up.',
    tips: ['Keep slight bend in elbows', 'Inhale deeply as weight drops back']
  },

  // BACK
  {
    id: 'barbell_deadlift',
    name: 'Conventional Barbell Deadlift',
    category: 'Back',
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Core'],
    equipment: 'Barbell',
    instructions: 'Stand with bar over mid-foot, hip-width stance. Hinge at hips to grip bar outside legs. Pull slack out of the bar, wedge hips down, brace core, and drive floor away to lockout.',
    tips: ['Keep bar against your shins and thighs', 'Engage lats by bending the bar around shins', 'Do not hyperextend lower back at lockout']
  },
  {
    id: 'barbell_bent_over_row',
    name: 'Barbell Bent Over Row',
    category: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    equipment: 'Barbell',
    instructions: 'Hinge hips to approximately 45 degrees with flat spine. Grip bar overhand or underhand, pull bar towards belly button leading with elbows, and lower under control.',
    tips: ['Keep torso locked without heaving with legs', 'Retract shoulder blades at the top of the pull']
  },
  {
    id: 'lat_pulldown',
    name: 'Lat Pulldown',
    category: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    equipment: 'Cable',
    instructions: 'Sit securely under thigh pads with a wide grip. Lean back slightly, depress scapulae, and pull bar down to upper collarbone, driving elbows down and back.',
    tips: ['Avoid excessive backward swinging', 'Focus on pulling with your back, not forearms']
  },
  {
    id: 'seated_cable_row',
    name: 'Seated Cable Row',
    category: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    equipment: 'Cable',
    instructions: 'Sit upright with knees slightly bent. Pull handle towards midsection while keeping chest elevated and shoulders pinned down. Slowly release with control.',
    tips: ['Do not round lower back during stretch', 'Pause for a full second at full contraction']
  },
  {
    id: 'pull_ups',
    name: 'Pull-Ups',
    category: 'Back',
    secondaryMuscles: ['Biceps', 'Core'],
    equipment: 'Bodyweight',
    instructions: 'Hang from pull-up bar with overhand grip wider than shoulders. Pull chin over bar by driving elbows downward into back pockets, then lower fully to dead hang.',
    tips: ['Start every rep from full dead hang', 'Keep legs crossed and core braced']
  },
  {
    id: 'chest_supported_t_bar_row',
    name: 'Chest Supported T-Bar Row',
    category: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    equipment: 'Machine',
    instructions: 'Lie face down on support pad. Grasp handles, retract scapulae, and pull elbows past torso. Ideal for isolating upper back without spinal fatigue.',
    tips: ['Keep chest firmly against pad throughout rep', 'Do not shrug shoulders towards ears']
  },

  // SHOULDERS
  {
    id: 'overhead_barbell_press',
    name: 'Overhead Barbell Press (OHP)',
    category: 'Shoulders',
    secondaryMuscles: ['Triceps', 'Core'],
    equipment: 'Barbell',
    instructions: 'Stand tall with bar racked at upper collarbone. Squeeze glutes and quads. Press bar straight up, pulling head back slightly, then bring head through window once bar clears forehead.',
    tips: ['Lock out directly over mid-foot/ears', 'Do not arch lower back excessively']
  },
  {
    id: 'dumbbell_lateral_raise',
    name: 'Dumbbell Lateral Raise',
    category: 'Shoulders',
    secondaryMuscles: ['Shoulders'],
    equipment: 'Dumbbell',
    instructions: 'Stand with dumbbells at sides. Slight forward lean, raise arms outwards in scapular plane with elbows slightly bent until parallel with shoulders.',
    tips: ['Lead with elbows, not wrists', 'Control the 3-second descent without swinging']
  },
  {
    id: 'cable_face_pull',
    name: 'Cable Face Pull',
    category: 'Shoulders',
    secondaryMuscles: ['Back'],
    equipment: 'Cable',
    instructions: 'Attach rope to upper cable. Grasp with thumbs facing backward. Pull rope towards bridge of nose, separating hands and externally rotating shoulders.',
    tips: ['Crucial for shoulder health & posture', 'Keep elbows high throughout movement']
  },
  {
    id: 'seated_dumbbell_shoulder_press',
    name: 'Seated Dumbbell Shoulder Press',
    category: 'Shoulders',
    secondaryMuscles: ['Triceps'],
    equipment: 'Dumbbell',
    instructions: 'Sit on upright bench. Press dumbbells overhead in controlled vertical path, stopping just short of locking elbows, then descend to ear height.',
    tips: ['Keep forearms perpendicular to floor', 'Plant feet firmly']
  },
  {
    id: 'reverse_pec_deck_flye',
    name: 'Reverse Pec Deck / Rear Delt Flye',
    category: 'Shoulders',
    secondaryMuscles: ['Back'],
    equipment: 'Machine',
    instructions: 'Sit facing machine chest to pad. Reach arms forward and sweep them back in horizontal arc focusing strictly on posterior deltoids.',
    tips: ['Do not shrug traps', 'Keep arms nearly straight with soft elbows']
  },

  // LEGS - QUADS & GLUTES
  {
    id: 'barbell_back_squat',
    name: 'Barbell Back Squat',
    category: 'Quads',
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Core'],
    equipment: 'Barbell',
    instructions: 'Rest bar across upper traps. Unrack, set feet shoulder-width with toes flared 15-30 degrees. Inhale and brace 360 degrees. Descend until hip crease is below parallel, then drive floor away.',
    tips: ['Keep knees tracking in line with toes', 'Maintain upright chest and neutral spine', 'Drive hips up smoothly without pitching forward']
  },
  {
    id: 'leg_press',
    name: 'Incline 45° Leg Press',
    category: 'Quads',
    secondaryMuscles: ['Glutes', 'Hamstrings'],
    equipment: 'Machine',
    instructions: 'Sit in machine with back flush against pad. Place feet shoulder-width on platform. Release safety handles, lower weight until knees reach 90 degrees, and push back through mid-foot.',
    tips: ['Never allow lower back/tailbone to peel off seat', 'Do not fully lock out knees at top']
  },
  {
    id: 'bulgarian_split_squat',
    name: 'Bulgarian Split Squat',
    category: 'Quads',
    secondaryMuscles: ['Glutes', 'Hamstrings'],
    equipment: 'Dumbbell',
    instructions: 'Place rear foot elevated on bench behind you. Lower front knee until thigh is parallel with floor. Push through front heel to return to starting position.',
    tips: ['Lean torso slightly forward for glute bias, upright for quad bias', 'Keep front knee stable']
  },
  {
    id: 'leg_extension',
    name: 'Leg Extension Machine',
    category: 'Quads',
    secondaryMuscles: [],
    equipment: 'Machine',
    instructions: 'Align knee joint with machine pivot axis. Pad should sit across lower shins. Extend legs fully, squeeze quads for 1 second at top, then lower with tempo.',
    tips: ['Do not kick or use momentum', 'Slow 3-second eccentric']
  },

  // LEGS - HAMSTRINGS & GLUTES & CALVES
  {
    id: 'romanian_deadlift',
    name: 'Romanian Deadlift (RDL)',
    category: 'Hamstrings',
    secondaryMuscles: ['Glutes', 'Back'],
    equipment: 'Barbell',
    instructions: 'Stand holding bar at hip height. Push hips straight back with soft knees, sliding bar down along thighs until maximum hamstring stretch is felt, then squeeze glutes to stand tall.',
    tips: ['Movement is a pure hip hinge, not a squat', 'Keep spine rigid and bar against legs']
  },
  {
    id: 'seated_leg_curl',
    name: 'Seated Leg Curl',
    category: 'Hamstrings',
    secondaryMuscles: ['Calves'],
    equipment: 'Machine',
    instructions: 'Secure thigh pad snugly above knees. Flex hamstrings to curl pad underneath seat, pause for peak contraction, and slowly return under control.',
    tips: ['Seated provides greater hamstring stretch than lying', 'Keep toes dorsiflexed']
  },
  {
    id: 'barbell_hip_thrust',
    name: 'Barbell Hip Thrust',
    category: 'Glutes',
    secondaryMuscles: ['Hamstrings', 'Quads'],
    equipment: 'Barbell',
    instructions: 'Upper back against bench, barbell placed across hip crease with padding. Drive through heels to raise hips until torso and thighs form straight line. Squeeze glutes for 2 seconds at peak.',
    tips: ['Keep chin tucked looking forward, not up at ceiling', 'Shin should be vertical at top of movement']
  },
  {
    id: 'standing_calf_raise',
    name: 'Standing Calf Raise',
    category: 'Calves',
    secondaryMuscles: [],
    equipment: 'Machine',
    instructions: 'Balls of feet on step edge, shoulders under pads. Lower heels into deep stretch, pause 1 second, then explode onto balls of feet and squeeze calves hard.',
    tips: ['Never bounce at the bottom', 'Full range of motion beats heavy weight']
  },

  // ARMS - BICEPS & TRICEPS
  {
    id: 'barbell_bicep_curl',
    name: 'Barbell Bicep Curl',
    category: 'Biceps',
    secondaryMuscles: ['Forearms'],
    equipment: 'Barbell',
    instructions: 'Stand tall holding barbell with shoulder-width underhand grip. Curl bar upward towards chest keeping elbows pinned to ribs. Lower down until arms are fully extended.',
    tips: ['Avoid swinging hips or leaning back', 'Squeeze biceps hard at top']
  },
  {
    id: 'incline_dumbbell_curl',
    name: 'Incline Dumbbell Curl',
    category: 'Biceps',
    secondaryMuscles: ['Forearms'],
    equipment: 'Dumbbell',
    instructions: 'Sit on 45-degree incline bench with arms hanging straight down. Curl dumbbells up with full supination, placing long head of bicep in maximum stretch position.',
    tips: ['Keep elbows behind torso for maximum long head stretch', 'Do not let shoulders roll forward']
  },
  {
    id: 'dumbbell_hammer_curl',
    name: 'Dumbbell Hammer Curl',
    category: 'Biceps',
    secondaryMuscles: ['Forearms'],
    equipment: 'Dumbbell',
    instructions: 'Hold dumbbells with neutral palms-facing-inward grip. Curl up while maintaining neutral wrists to target brachialis and forearm brachioradialis.',
    tips: ['Superb for arm thickness and forearm development', 'Alternate or curl both together']
  },
  {
    id: 'tricep_rope_pushdown',
    name: 'Tricep Rope Pushdown',
    category: 'Triceps',
    secondaryMuscles: [],
    equipment: 'Cable',
    instructions: 'Stand facing high cable with rope attachment. Lock elbows by your sides, push rope down and spread ends apart at bottom for complete triceps contraction.',
    tips: ['Keep elbows stationary like hinges', 'Squeeze triceps for 1 full second at full extension']
  },
  {
    id: 'skull_crushers',
    name: 'EZ-Bar Skull Crushers (Lying Triceps Extension)',
    category: 'Triceps',
    secondaryMuscles: ['Chest'],
    equipment: 'Barbell',
    instructions: 'Lie on flat bench with EZ-bar pressed overhead. Keeping upper arms angled back slightly, bend elbows to lower bar towards crown of head, then extend arms back up.',
    tips: ['Keep upper arms fixed at slight backward angle to maintain continuous tension', 'Control the descent']
  },
  {
    id: 'cable_overhead_tricep_extension',
    name: 'Cable Overhead Tricep Extension',
    category: 'Triceps',
    secondaryMuscles: [],
    equipment: 'Cable',
    instructions: 'Set cable to mid/high position, face away, hold rope behind neck and lean forward. Extend elbows forward to full lockout, stretching the long head of the tricep.',
    tips: ['Gentler on elbows than free weights', 'Focus on the deep stretch behind head']
  },

  // CORE
  {
    id: 'hanging_leg_raise',
    name: 'Hanging Leg & Knee Raise',
    category: 'Core',
    secondaryMuscles: ['Back'],
    equipment: 'Bodyweight',
    instructions: 'Hang from bar with active shoulders. Without swinging, curl pelvis upward and raise straight legs (or knees) until parallel or higher. Lower slowly.',
    tips: ['Initiate by tucking pelvis, not just flexing hip flexors', 'Eliminate momentum before each rep']
  },
  {
    id: 'cable_woodchopper',
    name: 'Cable Woodchopper',
    category: 'Core',
    secondaryMuscles: ['Shoulders'],
    equipment: 'Cable',
    instructions: 'Hold cable with both hands beside shoulder. Rotate torso downward across body in diagonal cutting motion, pivoting on back foot, and resist on return.',
    tips: ['Rotate with torso and core, not just arms', 'Maintain athletic stable base']
  },
  {
    id: 'ab_wheel_rollout',
    name: 'Ab Wheel Rollout',
    category: 'Core',
    secondaryMuscles: ['Back', 'Shoulders'],
    equipment: 'Bodyweight',
    instructions: 'Kneel on mat with wheel below shoulders. Brace abs hard, roll wheel forward extending body as far as possible without sagging lower back, then contract abs to return.',
    tips: ['Tuck hips under with posterior pelvic tilt', 'Never allow lower back to arch into extension']
  },
  {
    id: 'plank_with_reach',
    name: 'Forearm Plank with Dynamic Reach',
    category: 'Core',
    secondaryMuscles: ['Shoulders'],
    equipment: 'Bodyweight',
    instructions: 'Hold rigid forearm plank. Slowly reach one arm straight out front without rotating hips. Alternate sides while keeping spine completely level.',
    tips: ['Keep hips dead square to floor', 'Squeeze glutes and quads']
  },

  // CARDIO & CONDITIONING
  {
    id: 'stairmaster_intervals',
    name: 'StairMaster HIIT Intervals',
    category: 'Cardio',
    secondaryMuscles: ['Quads', 'Glutes', 'Calves'],
    equipment: 'Machine',
    instructions: 'Climb stairs with upright posture without leaning heavily on side rails. Alternate between 60s moderate pace and 30s high intensity sprints.',
    tips: ['Do not rest your full upper body weight on handrails', 'Step through whole foot']
  },
  {
    id: 'rowing_machine_erg',
    name: 'Concept2 Rowing Machine Intervals',
    category: 'Cardio',
    secondaryMuscles: ['Back', 'Quads', 'Hamstrings', 'Arms'],
    equipment: 'Machine',
    instructions: 'Drive with legs first, swing hips open, pull handle to lower ribs. Reverse smoothly: arms away, hips hinge, legs compress.',
    tips: ['Legs 60%, Core 20%, Arms 20% power ratio', 'Keep damper between 3 and 5']
  }
];

export const MUSCLE_GROUPS: MuscleGroup[] = [
  'Chest',
  'Back',
  'Shoulders',
  'Biceps',
  'Triceps',
  'Quads',
  'Hamstrings',
  'Glutes',
  'Calves',
  'Core',
  'Cardio'
];

export const EQUIPMENT_LIST: EquipmentType[] = [
  'Barbell',
  'Dumbbell',
  'Machine',
  'Cable',
  'Bodyweight',
  'Kettlebell',
  'Smith Machine'
];
