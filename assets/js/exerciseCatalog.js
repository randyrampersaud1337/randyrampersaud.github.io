import { exercises } from "./exercises.js";

const container = document.getElementById("exercise-groups-container");
const filterButtons = document.querySelectorAll(".filter-btn");
let currentFilter = "all";

// One-to-one mapping: exercise names to image file paths
// Only exercises with matching images are included
const exerciseImageMap = {
    "Bench Press": "assets/images/exercises/bench press .gif",
    "Dumbbell Flyes": "assets/images/exercises/chest fly.gif",
    "Incline Dumbbell Press": "assets/images/exercises/chest press .gif",
    "Pull-ups": "assets/images/exercises/pull-up-647dd51506791.gif",
    "Bent-Over Rows": "assets/images/exercises/seated row .gif",
    "Lat Pulldowns": "assets/images/exercises/lateral pull down.gif",
    "Deadlift": "assets/images/exercises/barbell-deadlift-movement.webp",
    "Shoulder Press": "assets/images/exercises/Lever-Shoulder-Press.gif",
    "Lateral Raises": "assets/images/exercises/Lateral-Raise-Machine.gif",
    "Front Raises": "assets/images/exercises/shoulder raise.gif",
    "Upright Rows": "assets/images/exercises/barbell-upright-row-standing.gif",
    "Bicep Curls": "assets/images/exercises/Dumbbell-Curl.gif",
    "Tricep Dips": "assets/images/exercises/tricep dips.gif",
    "Hammer Curls": "assets/images/exercises/Hammer-Curl.gif",
    "Tricep Extensions": "assets/images/exercises/tríceps-extension.gif",
    "Squats": "assets/images/exercises/squat gif .gif",
    "Lunges": "assets/images/exercises/power-lunge.gif",
    "Leg Press": "assets/images/exercises/leg press.gif",
    "Leg Extensions": "assets/images/exercises/LEG-EXTENSION.gif",
    "Calf Raises": "assets/images/exercises/Dumbbell-Calf-Raise.gif",
    "Crunches": "assets/images/exercises/crunch gif .gif",
    "Russian Twists": "assets/images/exercises/russian twist.webp",
    "Bicycle Crunches": "assets/images/exercises/raised-sit-up.gif"
};

// Filter exercises to only include those with images
const exercisesWithImages = exercises.filter(exercise => exerciseImageMap.hasOwnProperty(exercise.name));

// Get exercise image path
function getExerciseImagePath(exerciseName) {
    return exerciseImageMap[exerciseName] || null;
}

// Group exercises by category
function groupExercisesByCategory(exercises) {
    const grouped = {};
    exercises.forEach(exercise => {
        if (!grouped[exercise.category]) {
            grouped[exercise.category] = [];
        }
        grouped[exercise.category].push(exercise);
    });
    return grouped;
}

// Create exercise card
function createExerciseCard(exercise) {
    const card = document.createElement("div");
    card.className = "exercise-card";
    
    const difficultyColor = exercise.difficulty === "Beginner" ? "#4caf50" : 
                           exercise.difficulty === "Intermediate" ? "#ff9800" : 
                           exercise.difficulty === "Advanced" ? "#f44336" : "#666";
    
    const imagePath = getExerciseImagePath(exercise.name);
    // All exercises should have images since we filtered them, but keep fallback just in case
    const imageHtml = imagePath 
        ? `<img src="${imagePath}" alt="${exercise.name}" class="exercise-img">`
        : `<div class="exercise-image-placeholder">
                <span class="exercise-icon">💪</span>
           </div>`;
    
    card.innerHTML = `
        <div class="exercise-image">
            ${imageHtml}
        </div>
        <div class="exercise-content">
            <div class="exercise-header">
                <h3 class="exercise-name">${exercise.name}</h3>
                <span class="difficulty-badge" style="background-color: ${difficultyColor}">
                    ${exercise.difficulty}
                </span>
            </div>
            <div class="exercise-meta">
                <span class="exercise-equipment">${exercise.equipment}</span>
                <span class="exercise-muscles">${exercise.muscleGroups.join(", ")}</span>
            </div>
            <p class="exercise-description">${exercise.description}</p>
            <div class="exercise-execution">
                <strong>How to Execute:</strong>
                <p>${exercise.execution || exercise.description}</p>
            </div>
        </div>
    `;
    
    return card;
}

// Render exercise groups
function renderExercises(filter = "all") {
    container.innerHTML = "";
    
    let filteredExercises = exercisesWithImages;
    if (filter !== "all") {
        filteredExercises = exercisesWithImages.filter(ex => ex.category === filter);
    }
    
    const grouped = groupExercisesByCategory(filteredExercises);
    const categoryOrder = ["Chest", "Back", "Shoulders", "Arms", "Legs", "Core", "Cardio"];
    
    categoryOrder.forEach(category => {
        if (grouped[category] && grouped[category].length > 0) {
            const groupSection = document.createElement("div");
            groupSection.className = "exercise-group";
            
            const groupHeader = document.createElement("h2");
            groupHeader.className = "group-header";
            groupHeader.textContent = category;
            groupSection.appendChild(groupHeader);
            
            const cardsContainer = document.createElement("div");
            cardsContainer.className = "exercise-cards-grid";
            
            grouped[category].forEach(exercise => {
                const card = createExerciseCard(exercise);
                cardsContainer.appendChild(card);
            });
            
            groupSection.appendChild(cardsContainer);
            container.appendChild(groupSection);
        }
    });
}

// Filter button event listeners
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        // Update active state
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        // Update filter and render
        currentFilter = btn.getAttribute("data-category");
        renderExercises(currentFilter);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

// Initial render
renderExercises();

