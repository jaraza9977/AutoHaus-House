
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface FilterSidebarProps {
    filters: Record<string, string[]>;
    priceMax?: number;
}

export function FilterSidebar({ filters, priceMax = 5000 }: FilterSidebarProps) {
    const [priceRange, setPriceRange] = useState([0, priceMax]);

    return (
        <Card className="sticky top-24 border-0 shadow-lg bg-card/50">
            <CardHeader className="border-b">
                <CardTitle className="font-headline text-xl">Filters</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <Accordion type="multiple" defaultValue={[...Object.keys(filters), 'price']} className="w-full">
                    {Object.entries(filters).map(([title, options]) => (
                        <AccordionItem value={title} key={title} className="px-6">
                            <AccordionTrigger className="py-4 font-semibold text-base hover:no-underline">{title}</AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-4">
                                    {options.map(option => (
                                        <div key={option} className="flex items-center space-x-3">
                                            <Checkbox id={`${title}-${option}`} className="h-5 w-5 rounded-[4px]" />
                                            <Label htmlFor={`${title}-${option}`} className="font-normal text-sm cursor-pointer hover:text-primary transition-colors">
                                                {option}
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                    <AccordionItem value="price" className="px-6">
                        <AccordionTrigger className="py-4 font-semibold text-base hover:no-underline">Price Range</AccordionTrigger>
                        <AccordionContent>
                            <div className="space-y-4 pt-2">
                                 <div className="flex justify-between text-sm">
                                    <span className="font-medium text-primary">${priceRange[0].toLocaleString()}</span>
                                    <span className="font-medium text-primary">${priceRange[1].toLocaleString()}</span>
                                </div>
                                <Slider
                                    max={priceMax}
                                    step={priceMax > 10000 ? 500 : 50}
                                    value={priceRange}
                                    onValueChange={(value) => setPriceRange(value as [number, number])}
                                />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
                <div className="p-6 border-t mt-4">
                    <Button className="w-full bg-accent hover:bg-accent/90" size="lg">Apply Filters</Button>
                </div>
            </CardContent>
        </Card>
    );
}
