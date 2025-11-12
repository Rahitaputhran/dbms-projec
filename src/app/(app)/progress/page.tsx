import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProgressPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Track Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is where you will track your progress. You'll be able to record your daily weight and see charts of your progress over time.</p>
      </CardContent>
    </Card>
  );
}
