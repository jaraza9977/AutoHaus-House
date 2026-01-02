
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from 'lucide-react';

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
            <CardContent className="p-6 space-y-6">
                {Object.entries(filters).map(([title, options]) => (
                     <div key={title} className="space-y-2">
                        <Label className="font-semibold text-base">{title}</Label>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="w-full justify-between font-normal">
                                    Select {title} <ChevronDown className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]">
                                <DropdownMenuLabel>Select {title}</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {options.map(option => (
                                   <DropdownMenuItem key={option} onSelect={(e) => e.preventDefault()} className="space-x-3">
                                        <Checkbox id={`${title}-${option}`} className="h-5 w-5 rounded-[4px]" />
                                        <Label htmlFor={`${title}-${option}`} className="font-normal text-sm cursor-pointer hover:text-primary transition-colors flex-1">
                                            {option}
                                        </Label>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                ))}
                
                <div className="space-y-2">
                    <Label className="font-semibold text-base">Price Range</Label>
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
                </div>

                <div className="pt-2">
                    <Button className="w-full bg-accent hover:bg-accent/90" size="lg">Apply Filters</Button>
                </div>
            </CardContent>
        </Card>
    );
}
