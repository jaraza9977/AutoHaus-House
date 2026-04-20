'use client';

import { ProductCard } from '@/components/shared/product-card';
import { FilterSidebar } from '@/components/shared/filter-sidebar';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import type { Car } from '@/lib/types';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function CarsPage() {
    const firestore = useFirestore();
    
    const carsQuery = useMemoFirebase(
        () => query(collection(firestore, 'cars'), orderBy('name')),
        [firestore]
    );

    const { data: carData, isLoading, error } = useCollection<Car>(carsQuery);

    const carFilters = {
        'Brand': ['Aura', 'Nomad', 'Vintage Motors'],
        'Condition': ['New', 'Used'],
        'Year': ['2024', '2023', '2020', '1990s', '1960s'],
    };

    if (isLoading) {
        return (
            <div className="container max-w-7xl mx-auto py-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Explore Cars</h1>
                    <p className="mt-4 text-xl text-muted-foreground">Find the vehicle that defines your journey.</p>
                </div>
                <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container max-w-7xl mx-auto py-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Explore Cars</h1>
                    <p className="mt-4 text-xl text-muted-foreground">Find the vehicle that defines your journey.</p>
                </div>
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        Failed to load cars. Please try again later.
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    return (
        <div className="container max-w-7xl mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Explore Cars</h1>
                <p className="mt-4 text-xl text-muted-foreground">Find the vehicle that defines your journey.</p>
            </div>
            <div className="flex flex-col lg:flex-row gap-8">
                <aside className="w-full lg:w-1/4 xl:w-1/5">
                    <FilterSidebar filters={carFilters} priceMax={150000} />
                </aside>
                <main className="w-full lg:w-3/4 xl:w-4/5">
                    {carData && carData.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {carData.map(item => (
                                <ProductCard key={item.id} product={item} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-muted-foreground">No cars available at the moment.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
