import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { furnitureData } from '@/lib/placeholder-data';
import { notFound } from 'next/navigation';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ShoppingCart, Heart } from 'lucide-react';
import { ProductCard } from '@/components/shared/product-card';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export default function FurnitureDetailPage({ params }: { params: { id: string } }) {
  const product = furnitureData.find(p => p.id === params.id);
  
  if (!product) {
    notFound();
  }

  const relatedProducts = furnitureData.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 3);
  const mainImage = getPlaceholderImage(product.imageId);
  const galleryImages = product.galleryIds.map(id => getPlaceholderImage(id));
  const displayImages = galleryImages.length > 0 ? galleryImages : [mainImage];


  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <div className="container max-w-7xl mx-auto py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        {/* Image Gallery */}
        <div className="w-full">
            <Carousel className="w-full">
            <CarouselContent>
                {displayImages.map(img => (
                <CarouselItem key={img.id}>
                    <Card className="overflow-hidden rounded-lg">
                    <div className="aspect-w-4 aspect-h-3 bg-secondary">
                        <Image src={img.imageUrl} alt={product.name} data-ai-hint={img.imageHint} fill className="object-cover" />
                    </div>
                    </Card>
                </CarouselItem>
                ))}
            </CarouselContent>
            {displayImages.length > 1 && <>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
            </>}
            </Carousel>
        </div>

        {/* Product Info & CTA */}
        <div className="flex flex-col">
            <div className="md:sticky md:top-24">
                <h1 className="text-3xl lg:text-4xl font-bold font-headline">{product.name}</h1>
                <p className="text-sm text-muted-foreground mt-2">{product.category} &bull; {product.material}</p>
                
                <p className="text-4xl font-bold text-primary mt-4">{formatPrice(product.price)}</p>

                <p className="mt-6 text-foreground/80">{product.description}</p>
                
                <Separator className="my-8" />
                
                <div className="flex gap-4">
                    <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-lg py-6">
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Add to Cart
                    </Button>
                    <Button size="lg" variant="outline" className="text-lg py-6">
                        <Heart className="h-5 w-5" />
                        <span className="sr-only">Add to Wishlist</span>
                    </Button>
                </div>
            </div>
        </div>
      </div>
      
      {/* Specs */}
      {product.specs.length > 0 && (
          <div className="mt-16">
              <h2 className="text-2xl font-bold font-headline mb-6">Specifications</h2>
              <Card>
                  <CardContent className="p-6">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                          {product.specs.map(spec => (
                              <div key={spec.name}>
                                  <p className="text-sm font-medium text-muted-foreground">{spec.name}</p>
                                  <p className="font-semibold">{spec.value}</p>
                              </div>
                          ))}
                      </div>
                  </CardContent>
              </Card>
          </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-24">
            <h2 className="text-2xl font-bold font-headline mb-8 text-center">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map(item => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
