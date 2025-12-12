import { lbstoInchesToMetrics, calculateBMI, getBMICategory } from "./bmiCalculator.js";

const form = document.getElementById("bmi-form");
const tableBody = document.getElementById("records-tbody");
const clearButton = document.getElementById("clear");
const STORAGE_KEY = "bmiRecords";

// Helper functions for localStorage
function saveRecords(records) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function loadRecords() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

function addRecordToTable(record) {
    const row = document.createElement("tr");
    row.innerHTML =
        "<td>" + record.name + "</td>" +
        "<td>" + record.weight + "</td>" +
        "<td>" + record.height + "</td>" +
        "<td>" + record.bmi + "</td>" +
        "<td>" + record.category + "</td>";
    tableBody.appendChild(row);
}

function renderRecords() {
    tableBody.innerHTML = "";
    const records = loadRecords();
    records.forEach(record => {
        addRecordToTable(record);
    });
}

// Load records from localStorage on page load
renderRecords();

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value || "Anonymous";
    const weightLbs = parseFloat(document.getElementById("weight").value);
    const heightInches = parseFloat(document.getElementById("height").value);

    if (
        isNaN(weightLbs) || isNaN(heightInches) ||
        weightLbs <= 0 || heightInches <= 0
    ) {
        alert("Please enter valid positive numbers for weight and height.");
        return;
    }

    const units = lbstoInchesToMetrics(weightLbs, heightInches);
    const bmi = calculateBMI(units.kg, units.m);
    const category = getBMICategory(bmi);

    // Create record object
    const record = {
        name: name,
        weight: weightLbs,
        height: heightInches,
        bmi: bmi.toFixed(1),
        category: category
    };

    // Add to table
    addRecordToTable(record);

    // Save to localStorage
    const records = loadRecords();
    records.push(record);
    saveRecords(records);

    form.reset();
});

clearButton.addEventListener("click", function () {
    if (confirm("Are you sure you want to clear all records?")) {
        tableBody.innerHTML = "";
        localStorage.removeItem(STORAGE_KEY);
    }
});
