"use client"

import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { Furniture, Car } from '@/lib/types';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type Product = Furniture | Car;

interface ProductCardProps {
  product: Product;
}

function isCar(product: Product): product is Car {
    return 'brand' in product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const image = getPlaceholderImage(product.imageId);
  const productType = isCar(product) ? 'cars' : 'furniture';

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleWishlistClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
  }

  return (
    <Card className="group overflow-hidden relative border-0 shadow-none hover:shadow-2xl transition-shadow duration-300 rounded-lg">
      <CardContent className="p-0">
        <Link href={`/${productType}/${product.id}`} className="block">
          <div className="relative aspect-w-4 aspect-h-3">
            <Image
              src={image.imageUrl}
              alt={product.name}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>
        <Button
          size="icon"
          variant="secondary"
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 h-9 w-9 rounded-full bg-background/70 backdrop-blur-sm hover:bg-background transition-all duration-300 opacity-0 group-hover:opacity-100"
        >
          <Heart className={cn("h-5 w-5 transition-colors", isWishlisted ? 'fill-red-500 text-red-500' : 'text-primary')} />
          <span className="sr-only">Add to wishlist</span>
        </Button>
        <div className="p-4 bg-background">
          <h3 className="font-headline font-semibold text-base truncate">
            <Link href={`/${productType}/${product.id}`}>{product.name}</Link>
          </h3>
          {isCar(product) && <p className="text-sm text-muted-foreground">{product.year} &bull; {product.condition}</p>}
          <div className="mt-2 flex items-baseline justify-between">
            <p className="text-lg font-bold text-primary">{formatPrice(product.price)}</p>
            {!isCar(product) && <p className="text-sm text-muted-foreground">{product.category}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
