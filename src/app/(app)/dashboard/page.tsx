"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Flame,
  Fish,
  Utensils,
  Leaf,
  Dumbbell,
  Droplets,
  Zap,
} from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import type { ChartConfig } from "@/components/ui/chart";

const weightChartData = [
  { date: "2024-07-01", weight: 75.5 },
  { date: "2024-07-02", weight: 75.2 },
  { date: "2024-07-03", weight: 75.1 },
  { date: "2024-07-04", weight: 75.0 },
  { date: "2024-07-05", weight: 74.8 },
  { date: "2024-07-06", weight: 74.9 },
  { date: "2024-07-07", weight: 74.6 },
];

const weightChartConfig = {
  weight: {
    label: "Weight",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

const calorieChartData = [
  { day: "Mon", calories: 2200, target: 2500 },
  { day: "Tue", calories: 2100, target: 2500 },
  { day: "Wed", calories: 2400, target: 2500 },
  { day: "Thu", calories: 2300, target: 2500 },
  { day: "Fri", calories: 2600, target: 2500 },
  { day: "Sat", calories: 2800, target: 2500 },
  { day: "Sun", calories: 2700, target: 2500 },
];

const calorieChartConfig = {
  calories: {
    label: "Consumed",
    color: "hsl(var(--chart-1))",
  },
  target: {
    label: "Target",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Calories Consumed
            </CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,350</div>
            <p className="text-xs text-muted-foreground">/ 2,500 kcal goal</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Protein</CardTitle>
            <Fish className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">120g</div>
            <p className="text-xs text-muted-foreground">/ 150g goal</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Carbs</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">200g</div>
            <p className="text-xs text-muted-foreground">/ 250g goal</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fats</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">60g</div>
            <p className="text-xs text-muted-foreground">/ 70g goal</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Calorie Intake</CardTitle>
            <CardDescription>
              Your calorie consumption for the last 7 days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={calorieChartConfig} className="h-64">
              <BarChart data={calorieChartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="calories" fill="var(--color-calories)" radius={4} />
                <Bar dataKey="target" fill="var(--color-target)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Weight Progress</CardTitle>
            <CardDescription>Your weight trend over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={weightChartConfig} className="h-64">
              <LineChart data={weightChartData}>
                <CartesianGrid horizontal={false} />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  domain={['dataMin - 1', 'dataMax + 1']}
                  hide
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <Line
                  dataKey="weight"
                  type="monotone"
                  stroke="var(--color-weight)"
                  strokeWidth={2}
                  dot={true}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
