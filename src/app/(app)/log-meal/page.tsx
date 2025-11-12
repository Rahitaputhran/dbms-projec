import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LogMealPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Log a Meal</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is where the meal logging form will be. You'll be able to log your meals by selecting food items, quantities, and meal types.</p>
      </CardContent>
    </Card>
  );
}
