import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FoodsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Food Database</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is where the food database will be displayed. You'll be able to browse and search for food items and their nutritional information.</p>
      </CardContent>
    </Card>
  );
}
