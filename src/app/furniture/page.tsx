import { ProductCard } from '@/components/shared/product-card';
import { furnitureData } from '@/lib/placeholder-data';
import { FilterSidebar } from '@/components/shared/filter-sidebar';

export default function FurniturePage() {
    const furnitureFilters = {
        'Category': ['Sofas', 'Tables', 'Chairs', 'Beds'],
        'Material': ['Fabric', 'Wood', 'Leather', 'Metal'],
        'Color': ['Light Gray', 'Natural Oak', 'Royal Blue', 'Black'],
    };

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
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {furnitureData.map(item => (
                            <ProductCard key={item.id} product={item} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}
