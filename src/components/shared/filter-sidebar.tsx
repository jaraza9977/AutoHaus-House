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
        <Card className="sticky top-24">
            <CardHeader>
                <CardTitle className="font-headline">Filters</CardTitle>
            </CardHeader>
            <CardContent>
                <Accordion type="multiple" defaultValue={[...Object.keys(filters), 'price']} className="w-full">
                    {Object.entries(filters).map(([title, options]) => (
                        <AccordionItem value={title} key={title}>
                            <AccordionTrigger className="font-semibold">{title}</AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-3">
                                    {options.map(option => (
                                        <div key={option} className="flex items-center space-x-2">
                                            <Checkbox id={`${title}-${option}`} />
                                            <Label htmlFor={`${title}-${option}`} className="font-normal cursor-pointer">{option}</Label>
                                        </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                    <AccordionItem value="price">
                        <AccordionTrigger className="font-semibold">Price Range</AccordionTrigger>
                        <AccordionContent>
                            <div className="space-y-4 pt-2">
                                <Slider
                                    max={priceMax}
                                    step={priceMax / 200}
                                    value={priceRange}
                                    onValueChange={(value) => setPriceRange(value as [number, number])}
                                />
                                <div className="flex justify-between text-sm text-muted-foreground">
                                    <span>${priceRange[0].toLocaleString()}</span>
                                    <span>${priceRange[1].toLocaleString()}</span>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
                <Button className="w-full mt-6 bg-accent hover:bg-accent/90">Apply Filters</Button>
            </CardContent>
        </Card>
    );
}
