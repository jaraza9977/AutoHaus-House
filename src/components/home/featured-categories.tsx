import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { featuredCategories } from '@/lib/placeholder-data';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export function FeaturedCategories() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Featured Categories</h2>
          <p className="mt-4 text-lg text-muted-foreground">Explore our curated collections</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCategories.map((category) => {
            const image = getPlaceholderImage(category.imageId);
            return (
              <Link href={category.href} key={category.id} className="group block">
                <Card className="overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-2">
                  <CardContent className="p-0">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={image.imageUrl}
                        alt={category.name}
                        data-ai-hint={image.imageHint}
                        fill
                        className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-headline text-lg font-semibold">{category.name}</h3>
                      <div className="mt-2 text-accent inline-flex items-center font-semibold">
                        Shop Now <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  );
}
