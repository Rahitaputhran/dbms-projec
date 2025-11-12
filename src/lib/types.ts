import { z } from "zod";
import { ACTIVITY_LEVELS, GENDERS, WEIGHT_GOALS } from "./constants";

export const mealPlanSchema = z.object({
  age: z.coerce.number().min(1, { message: "Age must be a positive number." }),
  weight: z.coerce.number().min(1, { message: "Weight must be a positive number." }),
  height: z.coerce.number().min(1, { message: "Height must be a positive number." }),
  gender: z.enum(GENDERS),
  activityLevel: z.enum(ACTIVITY_LEVELS),
  goal: z.enum(WEIGHT_GOALS),
  preferences: z
    .string()
    .min(10, { message: "Please describe your preferences." })
    .max(500, { message: "Preferences can be up to 500 characters." }),
});

export type MealPlanSchema = z.infer<typeof mealPlanSchema>;
