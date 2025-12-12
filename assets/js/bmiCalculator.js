// BMI category thresholds
export const BMI_CATEGORIES = {
    Under: 18.5,
    Normal: 24.9,
    Over: 29.9,
};

// Calculate BMI given metric values
export function calculateBMI(weightKg, heightM) {
    if (weightKg <= 0 || heightM <= 0) {
        return 0;
    }
    const bmi = weightKg / (heightM * heightM);
    return Number(bmi.toFixed(1));
}

// Return category label
export function getBMICategory(bmi) {
    if (bmi === 0) return "Invalid";

    if (bmi < 18.5) return "Under";
    if (bmi <= 24.9) return "Normal";
    if (bmi <= 29.9) return "Over";
    return "Obese";
}

// Convert lbs/in to kg/m
export function lbstoInchesToMetrics(lbs, inches) {
    const kg = lbs * 0.453592;
    const m = inches * 0.0254;

    return {
        kg: Number(kg.toFixed(2)),
        m: Number(m.toFixed(2)),
    };
}
