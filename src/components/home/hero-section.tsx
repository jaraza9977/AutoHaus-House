"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const headlines = [
  "Design Your Drive.",
  "Curate Your Comfort.",
  "Luxury in Motion & Stillness.",
];

export function HeroSection() {
  const [index, setIndex] = useState(0);

  const heroImages = useMemo(() => [
    getPlaceholderImage("hero-furniture"),
    getPlaceholderImage("hero-car"),
  ], []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % headlines.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] max-h-[1080px] overflow-hidden">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        {heroImages.map((image, i) => (
          <div
            key={image.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              (index % heroImages.length) === i ? "opacity-100" : "opacity-0"
            )}
          >
            <Image
              src={image.imageUrl}
              alt={image.description}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
              priority={i === 0}
            />
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
        <div className="relative h-24 overflow-hidden">
          {headlines.map((headline, i) => (
            <h1
              key={i}
              className={cn(
                "font-headline text-5xl font-bold tracking-tighter md:text-7xl lg:text-8xl absolute inset-x-0 transition-all duration-700 ease-in-out",
                index === i ? 'opacity-100 translate-y-0' : 'opacity-0',
                index > i ? '-translate-y-full' : 'translate-y-full'
              )}
            >
              {headline}
            </h1>
          ))}
        </div>

        <p className="mt-4 max-w-2xl text-lg text-neutral-200 md:text-xl">
          Discover a curated collection of premium cars and bespoke furniture that define your lifestyle.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-7 px-8 transform transition-transform hover:scale-105 focus-visible:ring-offset-0">
            <Link href="/furniture">
              Shop Furniture <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg py-7 px-8 transform transition-transform hover:scale-105 focus-visible:ring-white">
            <Link href="/cars">
              Explore Cars <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
