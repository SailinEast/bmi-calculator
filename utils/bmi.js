export function parsePositiveNumber(value) {
	if (typeof value !== "string" && typeof value !== "number") return null;
	if (value === undefined || value === null || String(value).trim() === "") {
		return null;
	}
	const num = Number(value);
	if (!Number.isFinite(num) || num <= 0) {
		return null;
	}
	return num;
}

export function calculateBmi(weight, height) {
	return weight / (height * height);
}

export function classifyBmi(bmi) {
	if (bmi < 18.5) {
		return { label: "Underweight", className: "underweight" };
	} else if (bmi < 25) {
		return { label: "Normal weight", className: "normal" };
	} else if (bmi < 30) {
		return { label: "Overweight", className: "overweight" };
	} else {
		return { label: "Obese", className: "obese" };
	}
}