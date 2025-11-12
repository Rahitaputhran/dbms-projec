"use server";

import { generatePersonalizedMealPlan } from "@/ai/flows/generate-personalized-meal-plan";
import { mealPlanSchema, type MealPlanSchema } from "@/lib/types";
import { calculateTDEE } from "@/lib/utils";

type FormState = {
  message: string;
  mealPlan?: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function getMealPlanAction(
  prevState: FormState,
  data: FormData
): Promise<FormState> {
  const formData = Object.fromEntries(data);
  const parsed = mealPlanSchema.safeParse(formData);

  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => issue.message);
    return {
      message: "Invalid form data.",
      issues,
      fields: data,
    };
  }

  const { weight, height, age, gender, activityLevel, goal, preferences } =
    parsed.data;

  try {
    const tdee = calculateTDEE({
      weight,
      height,
      age,
      gender,
      activityLevel,
    });

    const result = await generatePersonalizedMealPlan({
      tdee,
      goal,
      preferences: [preferences],
    });

    if (!result.mealPlan) {
      return { message: "Failed to generate a meal plan. Please try again." };
    }

    return { message: "success", mealPlan: result.mealPlan };
  } catch (e) {
    console.error(e);
    return { message: "An unexpected error occurred. Please try again." };
  }
}
