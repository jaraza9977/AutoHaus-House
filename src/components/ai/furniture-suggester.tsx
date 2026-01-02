'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  suggestFurnitureForCar,
  SuggestFurnitureForCarInput,
  SuggestFurnitureForCarOutput,
} from '@/ai/flows/suggest-furniture-for-car';
import { carData } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast"

const FormSchema = z.object({
  carModel: z.string({
    required_error: 'Please select a car model.',
  }),
});

export function FurnitureSuggester() {
  const [suggestion, setSuggestion] = useState<SuggestFurnitureForCarOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestFurnitureForCar(data as SuggestFurnitureForCarInput);
      setSuggestion(result);
    } catch (e) {
      toast({
        variant: "destructive",
        title: "An error occurred.",
        description: "Failed to get suggestions. Please try again.",
      });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-tool" className="py-16 sm:py-24">
      <div className="container max-w-4xl">
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto bg-primary text-primary-foreground rounded-full p-3 w-fit mb-4">
              <Wand2 className="h-6 w-6" />
            </div>
            <CardTitle className="font-headline text-3xl">Furnish Your Ride</CardTitle>
            <CardDescription className="text-lg">
              Let our AI stylist suggest the perfect furniture to complement your car's interior.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="carModel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select Your Car</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a car model..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {carData.map((car) => (
                            <SelectItem key={car.id} value={car.name}>
                              {car.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={isLoading}>
                  {isLoading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                  ) : (
                    'Get Suggestions'
                  )}
                </Button>
              </form>
            </Form>
            
            {suggestion && (
              <div className="mt-8">
                <h3 className="font-headline text-xl font-semibold mb-4 text-center">Style Suggestions for {form.getValues('carModel')}:</h3>
                <div className="bg-secondary p-6 rounded-lg">
                  <p className="whitespace-pre-wrap">{suggestion.suggestedFurnitureStyles}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
