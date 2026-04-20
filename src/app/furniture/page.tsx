'use client';

import { ProductCard } from '@/components/shared/product-card';
import { FilterSidebar } from '@/components/shared/filter-sidebar';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import type { Furniture } from '@/lib/types';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function FurniturePage() {
    const firestore = useFirestore();
    
    const furnitureQuery = useMemoFirebase(
        () => query(collection(firestore, 'furniture'), orderBy('name')),
        [firestore]
    );

    const { data: furnitureData, isLoading, error } = useCollection<Furniture>(furnitureQuery);

    const furnitureFilters = {
        'Category': ['Sofas', 'Tables', 'Chairs', 'Beds'],
        'Material': ['Fabric', 'Wood', 'Leather', 'Metal'],
        'Color': ['Light Gray', 'Natural Oak', 'Royal Blue', 'Black'],
    };

    if (isLoading) {
        return (
            <div className="container max-w-7xl mx-auto py-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Shop Furniture</h1>
                    <p className="mt-4 text-xl text-muted-foreground">Find the perfect pieces to complete your space.</p>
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
                    <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Shop Furniture</h1>
                    <p className="mt-4 text-xl text-muted-foreground">Find the perfect pieces to complete your space.</p>
                </div>
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        Failed to load furniture. Please try again later.
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    return (
        <div className="container max-w-7xl mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Shop Furniture</h1>
                <p className="mt-4 text-xl text-muted-foreground">Find the perfect pieces to complete your space.</p>
            </div>
            <div className="flex flex-col lg:flex-row gap-8">
                <aside className="w-full lg:w-1/4 xl:w-1/5">
                    <FilterSidebar filters={furnitureFilters} priceMax={5000} />
                </aside>
                <main className="w-full lg:w-3/4 xl:w-4/5">
                    {furnitureData && furnitureData.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {furnitureData.map(item => (
                                <ProductCard key={item.id} product={item} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-muted-foreground">No furniture available at the moment.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
