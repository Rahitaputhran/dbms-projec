"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getMealPlanAction } from "../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ACTIVITY_LEVELS, GENDERS, WEIGHT_GOALS } from "@/lib/constants";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { Bot, Loader2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <Loader2 className="animate-spin" />
      ) : (
        <Bot className="mr-2" />
      )}
      Generate Plan
    </Button>
  );
}

function MealPlanDisplay({ mealPlan }: { mealPlan: string }) {
    // Simple parser to extract days and content
    const days = mealPlan.split(/\n(?=Day \d+:)/).map(dayString => {
        const lines = dayString.split('\n');
        const title = lines[0];
        const content = lines.slice(1).join('\n');
        return { title, content };
    });

  return (
    <div className="mt-8 space-y-4">
      <h3 className="text-2xl font-bold text-primary">Your Personalized Meal Plan</h3>
      <Accordion type="single" collapsible className="w-full" defaultValue={days.length > 0 ? days[0].title : undefined}>
        {days.map(({title, content}) => (
          <AccordionItem value={title} key={title}>
            <AccordionTrigger>{title}</AccordionTrigger>
            <AccordionContent>
              <div className="prose prose-sm dark:prose-invert whitespace-pre-line text-foreground/90">
                {content}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}


export function MealPlanForm() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useFormState(getMealPlanAction, {
    message: "",
  });

  useEffect(() => {
    if (state.message === "success") {
      formRef.current?.reset();
    }
    if (state.message !== "" && state.message !== "success") {
      toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  return (
    <form ref={formRef} action={formAction} className="space-y-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2">
          <Label htmlFor="age">Age</Label>
          <Input id="age" name="age" type="number" placeholder="e.g., 30" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="weight">Weight (kg)</Label>
          <Input
            id="weight"
            name="weight"
            type="number"
            placeholder="e.g., 75"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="height">Height (cm)</Label>
          <Input
            id="height"
            name="height"
            type="number"
            placeholder="e.g., 180"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="gender">Gender</Label>
          <Select name="gender">
            <SelectTrigger id="gender">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              {GENDERS.map((gender) => (
                <SelectItem key={gender} value={gender}>
                  {gender}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="activity-level">Activity Level</Label>
          <Select name="activityLevel">
            <SelectTrigger id="activity-level">
              <SelectValue placeholder="Select activity level" />
            </SelectTrigger>
            <SelectContent>
              {ACTIVITY_LEVELS.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="goal">Weight Goal</Label>
          <Select name="goal">
            <SelectTrigger id="goal">
              <SelectValue placeholder="Select your goal" />
            </SelectTrigger>
            <SelectContent>
              {WEIGHT_GOALS.map((goal) => (
                <SelectItem key={goal} value={goal}>
                  {goal}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="preferences">Dietary Preferences & Restrictions</Label>
        <Textarea
          id="preferences"
          name="preferences"
          placeholder="e.g., vegetarian, allergic to peanuts, dislike mushrooms, prefer high-protein snacks."
          rows={4}
        />
        <p className="text-sm text-muted-foreground">
          Provide as much detail as possible for the best results.
        </p>
      </div>
      
      {state.issues && (
        <Alert variant="destructive">
          <AlertTitle>Invalid Input</AlertTitle>
          <AlertDescription>
            <ul className="list-disc pl-5">
              {state.issues.map((issue) => (
                <li key={issue}>{issue}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      <div className="flex justify-end">
        <SubmitButton />
      </div>

      {state.mealPlan && <MealPlanDisplay mealPlan={state.mealPlan} />}
    </form>
  );
}
