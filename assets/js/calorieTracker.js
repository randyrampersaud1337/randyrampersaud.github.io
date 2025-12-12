import { foods } from "./foods.js";

const STORAGE_KEY = "calorieTrackerLog";
const form = document.getElementById("food-form");
const foodSearch = document.getElementById("food-search");
const foodQuantity = document.getElementById("food-quantity");
const categoryFilter = document.getElementById("category-filter");
const suggestionsDiv = document.getElementById("food-suggestions");
const foodLogTbody = document.getElementById("food-log-tbody");
const clearButton = document.getElementById("clear-foods");
const selectedFoodPreview = document.getElementById("selected-food-preview");
const selectedFoodName = document.getElementById("selected-food-name");
const selectedFoodCalories = document.getElementById("selected-food-calories");
const selectedFoodUnit = document.getElementById("selected-food-unit");

let selectedFood = null;
let foodLog = [];

// Load food log from localStorage
function loadFoodLog() {
    const stored = localStorage.getItem(STORAGE_KEY);
    foodLog = stored ? JSON.parse(stored) : [];
    renderFoodLog();
    updateTotals();
}

// Save food log to localStorage
function saveFoodLog() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(foodLog));
}

// Filter foods based on search and category
function filterFoods(searchTerm, category) {
    let filtered = foods;
    
    if (category) {
        filtered = filtered.filter(food => food.category === category);
    }
    
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(food => 
            food.name.toLowerCase().includes(term)
        );
    }
    
    return filtered.slice(0, 10); // Limit to 10 suggestions
}

// Display food suggestions
function showSuggestions() {
    const searchTerm = foodSearch.value.trim();
    const category = categoryFilter.value;
    const filtered = filterFoods(searchTerm, category);
    
    suggestionsDiv.innerHTML = "";
    
    if (filtered.length === 0) {
        suggestionsDiv.style.display = "none";
        return;
    }
    
    suggestionsDiv.style.display = "block";
    
    filtered.forEach(food => {
        const div = document.createElement("div");
        div.className = "suggestion-item";
        div.innerHTML = `
            <strong>${food.name}</strong>
            <span class="suggestion-details">${food.caloriesPerUnit} cal / ${food.unit} • ${food.category}</span>
        `;
        div.addEventListener("click", () => {
            selectFood(food);
        });
        suggestionsDiv.appendChild(div);
    });
}

// Select a food
function selectFood(food) {
    selectedFood = food;
    foodSearch.value = food.name;
    foodQuantity.value = 1;
    suggestionsDiv.style.display = "none";
    
    // Show preview
    selectedFoodName.textContent = food.name;
    selectedFoodCalories.textContent = food.caloriesPerUnit;
    selectedFoodUnit.textContent = food.unit;
    selectedFoodPreview.style.display = "block";
}

// Add food to log
function addFoodToLog() {
    if (!selectedFood) {
        alert("Please select a food first.");
        return;
    }
    
    const quantity = parseFloat(foodQuantity.value);
    if (isNaN(quantity) || quantity <= 0) {
        alert("Please enter a valid quantity.");
        return;
    }
    
    const logEntry = {
        id: Date.now(),
        foodId: selectedFood.id,
        name: selectedFood.name,
        quantity: quantity,
        unit: selectedFood.unit,
        calories: Math.round(selectedFood.caloriesPerUnit * quantity),
        protein: Math.round(selectedFood.protein * quantity * 10) / 10,
        carbs: Math.round(selectedFood.carbs * quantity * 10) / 10,
        fat: Math.round(selectedFood.fat * quantity * 10) / 10
    };
    
    foodLog.push(logEntry);
    saveFoodLog();
    renderFoodLog();
    updateTotals();
    
    // Reset form
    foodSearch.value = "";
    foodQuantity.value = 1;
    selectedFood = null;
    selectedFoodPreview.style.display = "none";
}

// Remove food from log
function removeFoodFromLog(id) {
    foodLog = foodLog.filter(entry => entry.id !== id);
    saveFoodLog();
    renderFoodLog();
    updateTotals();
}

// Render food log table
function renderFoodLog() {
    foodLogTbody.innerHTML = "";
    
    if (foodLog.length === 0) {
        foodLogTbody.innerHTML = `
            <tr id="empty-log">
                <td colspan="7" style="text-align: center; color: #999; padding: 20px;">
                    No foods added yet. Start by searching and adding foods above.
                </td>
            </tr>
        `;
        return;
    }
    
    foodLog.forEach(entry => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${entry.name}</td>
            <td>${entry.quantity} ${entry.unit}</td>
            <td>${entry.calories}</td>
            <td>${entry.protein}g</td>
            <td>${entry.carbs}g</td>
            <td>${entry.fat}g</td>
            <td>
                <button class="remove-btn" data-id="${entry.id}">Remove</button>
            </td>
        `;
        foodLogTbody.appendChild(row);
    });
    
    // Add event listeners to remove buttons
    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = parseInt(e.target.getAttribute("data-id"));
            removeFoodFromLog(id);
        });
    });
}

// Update totals display
function updateTotals() {
    const totals = foodLog.reduce((acc, entry) => {
        acc.calories += entry.calories;
        acc.protein += entry.protein;
        acc.carbs += entry.carbs;
        acc.fat += entry.fat;
        return acc;
    }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
    
    document.getElementById("total-calories").textContent = Math.round(totals.calories);
    document.getElementById("total-protein").textContent = Math.round(totals.protein * 10) / 10 + "g";
    document.getElementById("total-carbs").textContent = Math.round(totals.carbs * 10) / 10 + "g";
    document.getElementById("total-fat").textContent = Math.round(totals.fat * 10) / 10 + "g";
}

// Event listeners
foodSearch.addEventListener("input", showSuggestions);
categoryFilter.addEventListener("change", () => {
    showSuggestions();
    if (selectedFood && categoryFilter.value && selectedFood.category !== categoryFilter.value) {
        selectedFood = null;
        selectedFoodPreview.style.display = "none";
        foodSearch.value = "";
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    addFoodToLog();
});

clearButton.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all foods from today's log?")) {
        foodLog = [];
        saveFoodLog();
        renderFoodLog();
        updateTotals();
    }
});

// Hide suggestions when clicking outside
document.addEventListener("click", (e) => {
    if (!foodSearch.contains(e.target) && !suggestionsDiv.contains(e.target)) {
        suggestionsDiv.style.display = "none";
    }
});

// Load food log on page load
loadFoodLog();

