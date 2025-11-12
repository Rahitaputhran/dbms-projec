import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MealPlanForm } from "./components/meal-plan-form";

export default function MealPlanPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Personalized Meal Plan</CardTitle>
        <CardDescription>
          Fill in your details below to generate a personalized meal plan using
          AI. The more details you provide, the better the plan will be.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <MealPlanForm />
      </CardContent>
    </Card>
  );
}
