import { ProductCard } from '@/components/shared/product-card';
import { carData } from '@/lib/placeholder-data';
import { FilterSidebar } from '@/components/shared/filter-sidebar';

export default function CarsPage() {
    const carFilters = {
        'Brand': ['Aura', 'Nomad', 'Vintage Motors'],
        'Condition': ['New', 'Used'],
        'Year': ['2024', '2023', '2020', '1990s', '1960s'],
    };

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
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {carData.map(item => (
                            <ProductCard key={item.id} product={item} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}
