// Exercise catalog data
export const exercises = [
    // Upper Body - Chest
    {
        id: 1,
        name: "Push-ups",
        category: "Chest",
        muscleGroups: ["Chest", "Shoulders", "Triceps"],
        equipment: "Bodyweight",
        difficulty: "Beginner",
        description: "A classic bodyweight exercise that targets the chest, shoulders, and triceps. Keep your body in a straight line from head to heels.",
        execution: "Start in plank position with hands slightly wider than shoulders. Lower your body until chest nearly touches floor, keeping core tight. Push back up to starting position. Keep body straight throughout.",
        caloriesPerMinute: 8
    },
    {
        id: 2,
        name: "Bench Press",
        category: "Chest",
        muscleGroups: ["Chest", "Shoulders", "Triceps"],
        equipment: "Barbell, Bench",
        difficulty: "Intermediate",
        description: "Lie on a bench and press a barbell upward from your chest. Focus on controlled movement and proper form.",
        execution: "Lie flat on bench with feet on floor. Grip bar slightly wider than shoulder-width. Lower bar to chest with control, keeping elbows at 45-degree angle. Press bar up explosively but controlled. Keep shoulder blades retracted.",
        caloriesPerMinute: 10
    },
    {
        id: 3,
        name: "Dumbbell Flyes",
        category: "Chest",
        muscleGroups: ["Chest"],
        equipment: "Dumbbells, Bench",
        difficulty: "Intermediate",
        description: "Lie on a bench with dumbbells and perform a flye motion to stretch and contract the chest muscles.",
        execution: "Lie on bench holding dumbbells above chest with slight bend in elbows. Lower weights in wide arc until you feel stretch in chest. Squeeze chest to bring weights back together above chest. Keep slight elbow bend throughout.",
        caloriesPerMinute: 7
    },
    {
        id: 4,
        name: "Incline Dumbbell Press",
        category: "Chest",
        muscleGroups: ["Upper Chest", "Shoulders"],
        equipment: "Dumbbells, Incline Bench",
        difficulty: "Intermediate",
        description: "Press dumbbells upward on an inclined bench to target the upper portion of the chest.",
        execution: "Set bench to 30-45 degree incline. Hold dumbbells at chest level with palms facing forward. Press weights up and slightly together until arms are extended. Lower with control back to chest level.",
        caloriesPerMinute: 9
    },

    // Upper Body - Back
    {
        id: 5,
        name: "Pull-ups",
        category: "Back",
        muscleGroups: ["Lats", "Biceps", "Rhomboids"],
        equipment: "Pull-up Bar",
        difficulty: "Intermediate",
        description: "Hang from a bar and pull your body up until your chin clears the bar. Excellent for building upper body strength.",
        execution: "Hang from bar with overhand grip, hands slightly wider than shoulders. Pull body up by engaging lats and biceps until chin clears bar. Lower with control to full arm extension. Keep core tight throughout.",
        caloriesPerMinute: 9
    },
    {
        id: 6,
        name: "Bent-Over Rows",
        category: "Back",
        muscleGroups: ["Lats", "Rhomboids", "Biceps"],
        equipment: "Barbell or Dumbbells",
        difficulty: "Intermediate",
        description: "Bend forward and row weights toward your lower chest/upper abdomen to target the back muscles.",
        execution: "Stand with feet hip-width apart, hinge at hips keeping back straight. Hold weights with arms hanging. Pull weights to lower chest/upper abdomen, squeezing shoulder blades together. Lower with control.",
        caloriesPerMinute: 8
    },
    {
        id: 7,
        name: "Lat Pulldowns",
        category: "Back",
        muscleGroups: ["Lats", "Biceps"],
        equipment: "Cable Machine",
        difficulty: "Beginner",
        description: "Pull a bar down to your upper chest while seated. Great alternative to pull-ups for beginners.",
        execution: "Sit at lat pulldown machine, grip bar wider than shoulders. Lean back slightly, pull bar down to upper chest. Squeeze lats at bottom. Control the weight back up. Keep core engaged.",
        caloriesPerMinute: 7
    },
    {
        id: 8,
        name: "Deadlift",
        category: "Back",
        muscleGroups: ["Lower Back", "Glutes", "Hamstrings", "Traps"],
        equipment: "Barbell",
        difficulty: "Advanced",
        description: "Lift a barbell from the ground to a standing position. One of the most effective compound exercises.",
        execution: "Stand with feet hip-width, bar over mid-foot. Hinge at hips and bend knees to grip bar. Keep back straight, chest up. Drive through heels and extend hips and knees simultaneously. Stand tall, then reverse motion.",
        caloriesPerMinute: 12
    },

    // Upper Body - Shoulders
    {
        id: 9,
        name: "Shoulder Press",
        category: "Shoulders",
        muscleGroups: ["Shoulders", "Triceps"],
        equipment: "Dumbbells or Barbell",
        difficulty: "Intermediate",
        description: "Press weights overhead from shoulder height. Can be done seated or standing.",
        execution: "Hold weights at shoulder height, palms facing forward. Press weights straight up until arms are fully extended overhead. Lower with control back to shoulders. Keep core tight and avoid arching back excessively.",
        caloriesPerMinute: 8
    },
    {
        id: 10,
        name: "Lateral Raises",
        category: "Shoulders",
        muscleGroups: ["Shoulders"],
        equipment: "Dumbbells",
        difficulty: "Beginner",
        description: "Raise dumbbells out to your sides until arms are parallel to the floor. Targets the side deltoids.",
        execution: "Stand holding dumbbells at sides with slight bend in elbows. Raise arms out to sides until parallel to floor. Keep slight elbow bend throughout. Lower with control. Don't swing or use momentum.",
        caloriesPerMinute: 5
    },
    {
        id: 11,
        name: "Front Raises",
        category: "Shoulders",
        muscleGroups: ["Shoulders"],
        equipment: "Dumbbells",
        difficulty: "Beginner",
        description: "Raise dumbbells forward until arms are parallel to the floor. Targets the front deltoids.",
        execution: "Stand holding dumbbells in front of thighs, palms facing down. Raise weights forward until arms are parallel to floor. Keep slight bend in elbows. Lower with control. Keep core engaged.",
        caloriesPerMinute: 5
    },
    {
        id: 12,
        name: "Upright Rows",
        category: "Shoulders",
        muscleGroups: ["Shoulders", "Traps"],
        equipment: "Barbell or Dumbbells",
        difficulty: "Intermediate",
        description: "Pull weights upward along your body to shoulder height. Targets shoulders and upper traps.",
        execution: "Hold weight with narrow grip in front of body. Pull weight up along body to shoulder height, leading with elbows. Keep weight close to body. Lower with control.",
        caloriesPerMinute: 7
    },

    // Upper Body - Arms
    {
        id: 13,
        name: "Bicep Curls",
        category: "Arms",
        muscleGroups: ["Biceps"],
        equipment: "Dumbbells or Barbell",
        difficulty: "Beginner",
        description: "Curl weights upward by flexing your biceps. Keep your elbows stationary.",
        execution: "Stand holding weights at sides, palms facing forward. Keep elbows close to body. Curl weights up by flexing biceps until weights reach shoulders. Squeeze biceps at top. Lower slowly with control.",
        caloriesPerMinute: 4
    },
    {
        id: 14,
        name: "Tricep Dips",
        category: "Arms",
        muscleGroups: ["Triceps", "Shoulders"],
        equipment: "Bodyweight or Bench",
        difficulty: "Intermediate",
        description: "Lower and raise your body using your arms on a bench or parallel bars. Targets the triceps.",
        execution: "Sit on edge of bench, place hands next to hips. Slide forward so bodyweight is on arms. Lower body by bending elbows until arms form 90-degree angle. Push back up to starting position. Keep legs straight or bent for easier variation.",
        caloriesPerMinute: 7
    },
    {
        id: 15,
        name: "Hammer Curls",
        category: "Arms",
        muscleGroups: ["Biceps", "Forearms"],
        equipment: "Dumbbells",
        difficulty: "Beginner",
        description: "Curl dumbbells with a neutral grip (palms facing each other). Targets biceps and forearms.",
        execution: "Stand holding dumbbells at sides with palms facing each other (neutral grip). Keep elbows close to body. Curl weights up by flexing biceps, keeping palms facing each other. Lower slowly with control.",
        caloriesPerMinute: 5
    },
    {
        id: 16,
        name: "Tricep Extensions",
        category: "Arms",
        muscleGroups: ["Triceps"],
        equipment: "Dumbbell or Cable",
        difficulty: "Beginner",
        description: "Extend your arms overhead or behind your head to target the triceps.",
        execution: "Hold weight overhead with both hands or one dumbbell behind head. Keep elbows pointing forward. Extend arms to straighten elbows, squeezing triceps. Lower weight back to starting position with control.",
        caloriesPerMinute: 5
    },

    // Lower Body - Legs
    {
        id: 17,
        name: "Squats",
        category: "Legs",
        muscleGroups: ["Quadriceps", "Glutes", "Hamstrings"],
        equipment: "Bodyweight or Barbell",
        difficulty: "Beginner",
        description: "Lower your body by bending your knees and hips, then return to standing. The king of leg exercises.",
        execution: "Stand with feet shoulder-width apart, toes slightly out. Lower hips back and down as if sitting in chair. Go down until thighs parallel to floor or lower. Keep chest up and knees tracking over toes. Drive through heels to stand back up.",
        caloriesPerMinute: 10
    },
    {
        id: 18,
        name: "Lunges",
        category: "Legs",
        muscleGroups: ["Quadriceps", "Glutes", "Hamstrings"],
        equipment: "Bodyweight or Dumbbells",
        difficulty: "Beginner",
        description: "Step forward into a lunge position, lowering your back knee toward the ground.",
        execution: "Stand tall, step forward with one leg into lunge position. Lower hips until both knees are bent at 90 degrees. Front knee should be over ankle, back knee hovering above ground. Push through front heel to return to start. Alternate legs.",
        caloriesPerMinute: 8
    },
    {
        id: 19,
        name: "Leg Press",
        category: "Legs",
        muscleGroups: ["Quadriceps", "Glutes"],
        equipment: "Leg Press Machine",
        difficulty: "Beginner",
        description: "Press weight away from your body using your legs while seated. Safer alternative to squats.",
        execution: "Sit in leg press machine with feet shoulder-width on platform. Lower weight by bending knees until thighs parallel to platform. Press through heels to extend legs. Don't lock knees at top.",
        caloriesPerMinute: 9
    },
    {
        id: 20,
        name: "Romanian Deadlift",
        category: "Legs",
        muscleGroups: ["Hamstrings", "Glutes", "Lower Back"],
        equipment: "Barbell or Dumbbells",
        difficulty: "Intermediate",
        description: "Hinge at the hips while keeping legs relatively straight to target the posterior chain.",
        execution: "Hold weight in front of thighs. Hinge at hips, pushing hips back while keeping back straight. Lower weight along legs until you feel stretch in hamstrings. Keep slight knee bend. Squeeze glutes to return to standing.",
        caloriesPerMinute: 8
    },
    {
        id: 21,
        name: "Leg Curls",
        category: "Legs",
        muscleGroups: ["Hamstrings"],
        equipment: "Leg Curl Machine",
        difficulty: "Beginner",
        description: "Curl your legs against resistance to target the hamstring muscles.",
        execution: "Sit in leg curl machine, place ankles under pad. Curl legs up by flexing hamstrings until pad touches glutes. Squeeze hamstrings at top. Lower with control to starting position.",
        caloriesPerMinute: 5
    },
    {
        id: 22,
        name: "Leg Extensions",
        category: "Legs",
        muscleGroups: ["Quadriceps"],
        equipment: "Leg Extension Machine",
        difficulty: "Beginner",
        description: "Extend your legs against resistance to isolate and target the quadriceps.",
        execution: "Sit in leg extension machine, place shins behind pad. Extend legs by contracting quadriceps until legs are straight. Squeeze quads at top. Lower with control, don't let weight stack drop.",
        caloriesPerMinute: 5
    },
    {
        id: 23,
        name: "Calf Raises",
        category: "Legs",
        muscleGroups: ["Calves"],
        equipment: "Bodyweight or Machine",
        difficulty: "Beginner",
        description: "Raise up onto your toes to target the calf muscles. Can be done standing or seated.",
        execution: "Stand on balls of feet, rise up onto toes as high as possible. Squeeze calves at top. Lower heels below platform level for full stretch. Can be done with or without weight.",
        caloriesPerMinute: 4
    },

    // Core
    {
        id: 24,
        name: "Plank",
        category: "Core",
        muscleGroups: ["Core", "Shoulders"],
        equipment: "Bodyweight",
        difficulty: "Beginner",
        description: "Hold your body in a straight line supported by your forearms and toes. Excellent core stability exercise.",
        execution: "Start in push-up position, lower to forearms. Keep body straight from head to heels. Engage core and glutes. Hold position, breathing normally. Don't let hips sag or rise.",
        caloriesPerMinute: 3
    },
    {
        id: 25,
        name: "Crunches",
        category: "Core",
        muscleGroups: ["Abs"],
        equipment: "Bodyweight",
        difficulty: "Beginner",
        description: "Lie on your back and curl your upper body toward your knees to target the abdominal muscles.",
        execution: "Lie on back with knees bent, feet flat. Place hands behind head lightly. Curl upper body up, lifting shoulders off ground. Squeeze abs at top. Lower with control. Don't pull on neck.",
        caloriesPerMinute: 5
    },
    {
        id: 26,
        name: "Russian Twists",
        category: "Core",
        muscleGroups: ["Obliques", "Abs"],
        equipment: "Bodyweight or Medicine Ball",
        difficulty: "Beginner",
        description: "Sit and rotate your torso side to side to target the obliques and core.",
        execution: "Sit with knees bent, lean back slightly. Hold weight or clasp hands. Rotate torso side to side, touching ground on each side. Keep core engaged throughout. Don't let feet touch ground.",
        caloriesPerMinute: 6
    },
    {
        id: 27,
        name: "Mountain Climbers",
        category: "Core",
        muscleGroups: ["Core", "Shoulders", "Legs"],
        equipment: "Bodyweight",
        difficulty: "Intermediate",
        description: "In plank position, alternate bringing your knees toward your chest in a running motion.",
        execution: "Start in plank position. Alternate bringing knees to chest in running motion. Keep hips level, core tight. Move at controlled pace. Increase speed for more intensity.",
        caloriesPerMinute: 10
    },
    {
        id: 28,
        name: "Bicycle Crunches",
        category: "Core",
        muscleGroups: ["Abs", "Obliques"],
        equipment: "Bodyweight",
        difficulty: "Beginner",
        description: "Lie on your back and perform a cycling motion with your legs while touching opposite elbow to knee.",
        execution: "Lie on back, hands behind head. Bring one knee up while rotating opposite elbow toward it. Alternate sides in cycling motion. Keep lower back pressed to ground. Control the movement.",
        caloriesPerMinute: 7
    },
    {
        id: 29,
        name: "Dead Bug",
        category: "Core",
        muscleGroups: ["Core"],
        equipment: "Bodyweight",
        difficulty: "Beginner",
        description: "Lie on your back and alternately extend opposite arm and leg while maintaining core stability.",
        execution: "Lie on back, raise arms and legs to 90 degrees. Lower opposite arm and leg simultaneously while keeping core tight. Return to start. Alternate sides. Keep lower back pressed down.",
        caloriesPerMinute: 4
    },

    // Cardio
    {
        id: 30,
        name: "Running",
        category: "Cardio",
        muscleGroups: ["Legs", "Cardiovascular"],
        equipment: "None",
        difficulty: "Beginner",
        description: "Run at a steady pace or intervals. Excellent for cardiovascular health and calorie burning.",
        execution: "Start with proper running form: upright posture, slight forward lean. Land on mid-foot, not heel. Swing arms naturally. Maintain steady breathing. Can be done outdoors or on treadmill.",
        caloriesPerMinute: 12
    },
    {
        id: 31,
        name: "Jumping Jacks",
        category: "Cardio",
        muscleGroups: ["Full Body", "Cardiovascular"],
        equipment: "Bodyweight",
        difficulty: "Beginner",
        description: "Jump while spreading legs and raising arms overhead, then return to starting position.",
        execution: "Stand with feet together, arms at sides. Jump up spreading legs wide while raising arms overhead. Jump back to starting position. Land softly on balls of feet. Maintain rhythm.",
        caloriesPerMinute: 10
    },
    {
        id: 32,
        name: "Burpees",
        category: "Cardio",
        muscleGroups: ["Full Body", "Cardiovascular"],
        equipment: "Bodyweight",
        difficulty: "Advanced",
        description: "Squat down, jump back to plank, do a push-up, jump forward, and jump up. Full body exercise.",
        execution: "Start standing. Squat down placing hands on floor. Jump feet back to plank position. Do push-up. Jump feet forward. Explosively jump up with arms overhead. Repeat fluidly.",
        caloriesPerMinute: 15
    },
    {
        id: 33,
        name: "Jump Rope",
        category: "Cardio",
        muscleGroups: ["Legs", "Cardiovascular"],
        equipment: "Jump Rope",
        difficulty: "Intermediate",
        description: "Jump over a rope repeatedly. Great for coordination and cardiovascular fitness.",
        execution: "Hold rope handles, rope behind you. Swing rope overhead and jump as it approaches feet. Land on balls of feet, keep jumps small. Maintain rhythm. Keep elbows close to body.",
        caloriesPerMinute: 13
    },
    {
        id: 34,
        name: "High Knees",
        category: "Cardio",
        muscleGroups: ["Legs", "Cardiovascular"],
        equipment: "Bodyweight",
        difficulty: "Beginner",
        description: "Run in place while bringing your knees up toward your chest. Great warm-up exercise.",
        execution: "Stand tall, run in place bringing knees up toward chest. Pump arms naturally. Land on balls of feet. Keep torso upright. Increase speed for intensity.",
        caloriesPerMinute: 9
    },
    {
        id: 35,
        name: "Cycling",
        category: "Cardio",
        muscleGroups: ["Legs", "Cardiovascular"],
        equipment: "Bicycle or Stationary Bike",
        difficulty: "Beginner",
        description: "Pedal a bicycle or stationary bike. Low-impact cardio exercise.",
        execution: "Sit on bike with proper seat height. Pedal in smooth circular motion. Keep core engaged, shoulders relaxed. Maintain steady cadence. Can adjust resistance for intensity.",
        caloriesPerMinute: 10
    }
];

