import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateTDEE({
  weight,
  height,
  age,
  gender,
  activityLevel,
}: {
  weight: number;
  height: number;
  age: number;
  gender: 'Male' | 'Female';
  activityLevel: 'Low' | 'Medium' | 'High';
}) {
  let bmr: number;

  // Harris-Benedict Equation for BMR
  if (gender === 'Male') {
    bmr = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
  } else {
    bmr = 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;
  }

  const activityMultipliers = {
    Low: 1.2,
    Medium: 1.55,
    High: 1.9,
  };

  const tdee = bmr * activityMultipliers[activityLevel];
  return Math.round(tdee);
}
