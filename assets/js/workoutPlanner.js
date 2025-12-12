import { exercises } from "./exercises.js";

const STORAGE_KEY = "workoutSchedule";
const weeklySchedule = document.getElementById("weekly-schedule");

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

let workoutData = {};

// Load workout data from localStorage
function loadWorkoutData() {
    const stored = localStorage.getItem(STORAGE_KEY);
    workoutData = stored ? JSON.parse(stored) : {};
    renderWeeklySchedule();
}

// Save workout data to localStorage
function saveWorkoutData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workoutData));
}

// Initialize workout data for a day if it doesn't exist
function initDayData(day) {
    if (!workoutData[day]) {
        workoutData[day] = {
            exercises: []
        };
    }
}

// Add exercise to a day
function addExerciseToDay(day, exerciseId) {
    initDayData(day);
    const exercise = exercises.find(e => e.id === exerciseId);
    if (!exercise) return;

    const dayExercise = {
        id: Date.now(),
        exerciseId: exercise.id,
        name: exercise.name,
        category: exercise.category,
        sets: 3,
        reps: 10,
        weight: 0
    };

    workoutData[day].exercises.push(dayExercise);
    saveWorkoutData();
    renderDay(day);
}

// Remove exercise from a day
function removeExerciseFromDay(day, exerciseId) {
    if (!workoutData[day]) return;
    workoutData[day].exercises = workoutData[day].exercises.filter(ex => ex.id !== exerciseId);
    saveWorkoutData();
    renderDay(day);
}

// Update exercise data (sets, reps, weight)
function updateExerciseData(day, exerciseId, field, value) {
    if (!workoutData[day]) return;
    const exercise = workoutData[day].exercises.find(ex => ex.id === exerciseId);
    if (exercise) {
        exercise[field] = parseFloat(value) || 0;
        saveWorkoutData();
        renderDay(day);
    }
}

// Calculate total volume for a day (sum of sets × reps × weight)
function calculateDayTotal(day) {
    if (!workoutData[day] || !workoutData[day].exercises.length) return 0;
    
    return workoutData[day].exercises.reduce((total, ex) => {
        return total + (ex.sets * ex.reps * ex.weight);
    }, 0);
}

// Render a single day
function renderDay(day) {
    const dayContainer = document.getElementById(`day-${day}`);
    if (!dayContainer) return;

    initDayData(day);
    const dayExercises = workoutData[day].exercises || [];
    const totalVolume = calculateDayTotal(day);

    let exercisesHTML = "";
    
    if (dayExercises.length === 0) {
        exercisesHTML = `
            <div class="no-exercises">
                <p>No exercises added yet. Select an exercise from the dropdown above.</p>
            </div>
        `;
    } else {
        dayExercises.forEach(ex => {
            const exerciseVolume = ex.sets * ex.reps * ex.weight;
            exercisesHTML += `
                <div class="day-exercise-item">
                    <div class="exercise-name-section">
                        <h4>${ex.name}</h4>
                        <span class="exercise-category">${ex.category}</span>
                    </div>
                    <div class="exercise-inputs">
                        <div class="input-group">
                            <label>Sets</label>
                            <input type="number" class="exercise-input" 
                                   value="${ex.sets}" min="1" 
                                   data-day="${day}" data-exercise-id="${ex.id}" data-field="sets">
                        </div>
                        <div class="input-group">
                            <label>Reps</label>
                            <input type="number" class="exercise-input" 
                                   value="${ex.reps}" min="1" 
                                   data-day="${day}" data-exercise-id="${ex.id}" data-field="reps">
                        </div>
                        <div class="input-group">
                            <label>Weight (lbs)</label>
                            <input type="number" class="exercise-input" 
                                   value="${ex.weight}" min="0" step="0.5" 
                                   data-day="${day}" data-exercise-id="${ex.id}" data-field="weight">
                        </div>
                        <div class="exercise-volume">
                            <span class="volume-label">Volume:</span>
                            <span class="volume-value">${exerciseVolume.toLocaleString()} lbs</span>
                        </div>
                        <button class="btn-remove-exercise" 
                                data-day="${day}" 
                                data-exercise-id="${ex.id}">Remove</button>
                    </div>
                </div>
            `;
        });
    }

    const totalHTML = `
        <div class="day-total">
            <span class="total-label">Total Volume:</span>
            <span class="total-value">${totalVolume.toLocaleString()} lbs</span>
        </div>
    `;

    const exercisesContainer = dayContainer.querySelector(".day-exercises");
    const totalContainer = dayContainer.querySelector(".day-total-container");
    
    exercisesContainer.innerHTML = exercisesHTML;
    totalContainer.innerHTML = totalHTML;

    // Add event listeners for inputs
    exercisesContainer.querySelectorAll(".exercise-input").forEach(input => {
        input.addEventListener("change", (e) => {
            const day = e.target.getAttribute("data-day");
            const exerciseId = parseInt(e.target.getAttribute("data-exercise-id"));
            const field = e.target.getAttribute("data-field");
            const value = e.target.value;
            updateExerciseData(day, exerciseId, field, value);
        });
    });

    // Add event listeners for remove buttons
    exercisesContainer.querySelectorAll(".btn-remove-exercise").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const day = e.target.getAttribute("data-day");
            const exerciseId = parseInt(e.target.getAttribute("data-exercise-id"));
            removeExerciseFromDay(day, exerciseId);
        });
    });
}

// Render exercise dropdown for a day
function renderExerciseDropdown(day) {
    const dropdown = document.getElementById(`exercise-dropdown-${day}`);
    if (!dropdown) return;

    // Group exercises by category
    const categories = [...new Set(exercises.map(ex => ex.category))];
    
    let optionsHTML = '<option value="">Select an exercise...</option>';
    
    categories.forEach(category => {
        const categoryExercises = exercises.filter(ex => ex.category === category);
        optionsHTML += `<optgroup label="${category}">`;
        categoryExercises.forEach(ex => {
            optionsHTML += `<option value="${ex.id}">${ex.name}</option>`;
        });
        optionsHTML += `</optgroup>`;
    });

    dropdown.innerHTML = optionsHTML;

    // Add event listener
    dropdown.addEventListener("change", (e) => {
        const exerciseId = parseInt(e.target.value);
        if (exerciseId) {
            addExerciseToDay(day, exerciseId);
            e.target.value = ""; // Reset dropdown
        }
    });
}

// Render the entire weekly schedule
function renderWeeklySchedule() {
    weeklySchedule.innerHTML = "";

    daysOfWeek.forEach(day => {
        const dayCard = document.createElement("div");
        dayCard.className = "day-card";
        dayCard.id = `day-${day}`;
        
        dayCard.innerHTML = `
            <div class="day-header">
                <h2>${day}</h2>
                <select id="exercise-dropdown-${day}" class="exercise-dropdown">
                    <option value="">Select an exercise...</option>
                </select>
            </div>
            <div class="day-exercises"></div>
            <div class="day-total-container"></div>
        `;

        weeklySchedule.appendChild(dayCard);
        renderDay(day);
        renderExerciseDropdown(day);
    });
}

// Initialize on page load
loadWorkoutData();
